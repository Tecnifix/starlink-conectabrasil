import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { isChipCustomer, type ActivatedCustomer } from "./activation-session";

describe("chip customers awaiting delivery", () => {
  test("identifies the registered chip plan separately from equipment plans", () => {
    const customer: ActivatedCustomer = {
      name: "Teste",
      email: "teste@example.invalid",
      maskedCpf: "—",
      planName: "Chip Starlink — Internet Ilimitada",
      planPrice: 37,
    };
    assert.equal(isChipCustomer(customer), true);
    assert.equal(isChipCustomer({ ...customer, planName: "Residencial START" }), false);
    assert.equal(isChipCustomer(null), false);
  });
});