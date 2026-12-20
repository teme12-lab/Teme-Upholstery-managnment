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

async function ensureCustomerMembership({ name, phone }) {
  const customerKey = customerKeyFromPhone(phone);
  if (!customerKey) throw new Error("A valid customer phone number is required for membership");

  const existing = await CustomerMembership.findOne({ customerKey });
  if (existing) return ensureQrToken(existing);

  for (let attempt = 0; attempt < 3; attempt += 1) {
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

module.exports = {
  customerKeyFromPhone,
  ensureCustomerMembership,
  newQrToken,
};
