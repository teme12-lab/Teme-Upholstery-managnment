const crypto = require("crypto");
const CustomerMembership = require("../models/CustomerMembership");
const CustomerMembershipSequence = require("../models/CustomerMembershipSequence");

const sequenceId = "customer-membership";

function newQrToken() {
  return crypto.randomBytes(32).toString("hex");
}

function customerKeyFromPhone(phone) {
  return String(phone || "").replace(/\D/g, "");
}

function normalizeCustomerName(name) {
  return String(name || "").normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
}

async function ensureQrToken(membership) {
  if (membership.qrToken) return membership;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    membership.qrToken = newQrToken();
    try {
      return await membership.save();
    } catch (error) {
      if (error.code !== 11000) throw error;
      const current = await CustomerMembership.findById(membership._id);
      if (current && current.qrToken) return current;
      membership = current || membership;
    }
  }

  throw new Error("Unable to allocate a secure customer history token");
}

async function nextSequence() {
  try {
    return await CustomerMembershipSequence.findOneAndUpdate(
      { _id: sequenceId },
      { $inc: { sequence: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: false },
    );
  } catch (error) {
    if (error.code !== 11000) throw error;
    return CustomerMembershipSequence.findOneAndUpdate(
      { _id: sequenceId },
      { $inc: { sequence: 1 } },
      { new: true },
    );
  }
}

async function createMembershipForKey({ customerKey, name, phone }) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const existing = await CustomerMembership.findOne({ customerKey });
    if (existing) return ensureQrToken(existing);

    const counter = await nextSequence();
    if (!counter || !Number.isSafeInteger(counter.sequence) || counter.sequence < 1) {
      throw new Error("Unable to allocate a customer membership sequence");
    }
    const memberId = `TEME-CUS-${String(counter.sequence).padStart(4, "0")}`;
    try {
      return await CustomerMembership.create({
        customerKey,
        memberId,
        qrToken: newQrToken(),
        name: String(name || "").trim(),
        phone: String(phone || "").trim(),
      });
    } catch (error) {
      if (error.code !== 11000) throw error;
      const concurrentCustomer = await CustomerMembership.findOne({ customerKey });
      if (concurrentCustomer) return ensureQrToken(concurrentCustomer);
    }
  }

  throw new Error("Unable to allocate a unique customer membership ID");
}

async function ensureCustomerMembership({ name, phone }) {
  const phoneKey = customerKeyFromPhone(phone);
  if (!phoneKey) throw new Error("A valid customer phone number is required for membership");

  const normalizedName = normalizeCustomerName(name);
  const nameKey = normalizedName
    ? `${phoneKey}:${crypto.createHash("sha256").update(normalizedName).digest("hex").slice(0, 20)}`
    : phoneKey;
  const namedMembership = await CustomerMembership.findOne({ customerKey: nameKey });
  if (namedMembership) return ensureQrToken(namedMembership);

  const phoneValues = [...new Set([String(phone || "").trim(), phoneKey])];
  const phoneProfiles = await CustomerMembership.find({ phone: { $in: phoneValues } })
    .sort({ createdAt: 1, memberId: 1 });
  const matchingProfile = phoneProfiles.find(
    (profile) => (
      customerKeyFromPhone(profile.phone) === phoneKey
      && normalizeCustomerName(profile.name) === normalizedName
    ),
  );
  if (matchingProfile) return ensureQrToken(matchingProfile);

  const phoneMembership = await CustomerMembership.findOne({ customerKey: phoneKey });
  if (!phoneMembership || !normalizedName || !normalizeCustomerName(phoneMembership.name)) {
    const membership = await createMembershipForKey({
      customerKey: phoneKey,
      name,
      phone,
    });
    if (
      normalizedName
      && normalizeCustomerName(membership.name)
      && normalizeCustomerName(membership.name) !== normalizedName
    ) {
      return createMembershipForKey({
        customerKey: nameKey,
        name,
        phone,
      });
    }
    if (normalizedName && !normalizeCustomerName(membership.name)) {
      membership.name = String(name || "").trim();
      if (!membership.phone) membership.phone = String(phone || "").trim();
      await membership.save();
    }
    return membership;
  }
  if (normalizeCustomerName(phoneMembership.name) === normalizedName) {
    return ensureQrToken(phoneMembership);
  }

  return createMembershipForKey({
    customerKey: nameKey,
    name,
    phone,
  });
}

async function createCustomerMembershipProfile({ name, phone }) {
  const normalizedName = String(name || "").trim();
  const normalizedPhone = String(phone || "").trim();
  if (!normalizedName || !customerKeyFromPhone(normalizedPhone)) {
    throw new Error("A customer name and valid phone number are required");
  }

  return createMembershipForKey({
    customerKey: `profile:${crypto.randomBytes(16).toString("hex")}`,
    name: normalizedName,
    phone: normalizedPhone,
  });
}

module.exports = {
  customerKeyFromPhone,
  normalizeCustomerName,
  ensureCustomerMembership,
  createCustomerMembershipProfile,
  newQrToken,
};
