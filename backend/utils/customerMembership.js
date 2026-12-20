const CustomerMembership = require("../models/CustomerMembership");
const CustomerMembershipSequence = require("../models/CustomerMembershipSequence");

const sequenceId = "customer-membership";

function customerKeyFromPhone(phone) {
  return String(phone || "").replace(/\D/g, "");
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
  if (existing) return existing;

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
        name: String(name || "").trim(),
        phone: String(phone || "").trim(),
      });
    } catch (error) {
      if (error.code !== 11000) throw error;
      const concurrentCustomer = await CustomerMembership.findOne({ customerKey });
      if (concurrentCustomer) return concurrentCustomer;
    }
  }

  throw new Error("Unable to allocate a unique customer membership ID");
}

module.exports = { customerKeyFromPhone, ensureCustomerMembership };
