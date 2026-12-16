import { createChangeLens } from "../src/index.js";

const lens = createChangeLens({
  ignore: ["metadata.requestId", "metadata.updatedAt"]
});

lens.track("customer-123", {
  customer: {
    status: "active",
    creditLimit: 5000,
    address: { city: "Chennai" }
  },
  metadata: {
    requestId: "req-100",
    updatedAt: "2026-10-22"
  }
});

lens.registerFeature("AccountStatusBanner", ["customer.status"]);
lens.registerFeature("CreditLimitPanel", ["customer.creditLimit", "customer.status"]);
lens.registerFeature("AddressCard", ["customer.address"]);

const report = lens.analyze("customer-123", {
  customer: {
    status: "suspended",
    creditLimit: 5000,
    address: { city: "Chennai" }
  },
  metadata: {
    requestId: "req-101",
    updatedAt: "2026-10-23"
  }
});

console.log(JSON.stringify(report, null, 2));
