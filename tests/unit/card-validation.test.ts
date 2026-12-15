import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { cardOperationSchema } from "../../src/lib/card-validation";

test("card stock requires explicit upgrade, return and NFC confirmations", () => {
  assert.equal(cardOperationSchema.safeParse({ action: "prepare", requestId: randomUUID(), reference: "Pedido 123", normalConfirmed: true }).success, true);
  assert.equal(cardOperationSchema.safeParse({ action: "prepare", requestId: randomUUID(), reference: "Pedido 123" }).success, false);
  const complete = { action: "complete", requestId: randomUUID(), upgradeId: randomUUID(), premiumTested: true, normalReturned: true };
  assert.equal(cardOperationSchema.safeParse(complete).success, true);
  for (const key of ["premiumTested", "normalReturned"]) {
    assert.equal(cardOperationSchema.safeParse({ ...complete, [key]: false }).success, false);
    assert.equal(cardOperationSchema.safeParse({ ...complete, [key]: undefined }).success, false);
  }
  const assign = { action: "assign", requestId: randomUUID(), slug: "tarjeta-normal", reference: "Entrega 123", nfcRewritten: true };
  assert.equal(cardOperationSchema.safeParse(assign).success, true);
  assert.equal(cardOperationSchema.safeParse({ ...assign, nfcRewritten: false }).success, false);
  assert.equal(cardOperationSchema.safeParse({ ...assign, driverId: "someone-else" }).success, false);
  assert.equal(cardOperationSchema.safeParse({ ...assign, slug: "../admin" }).success, false);
  assert.equal(cardOperationSchema.safeParse({ action: "prepare", requestId: randomUUID(), reference: " " }).success, false);
});

test("keep and restore require retaining confirmation and never accept contradictory return consent", () => {
  const complete = { action: "complete", requestId: randomUUID(), upgradeId: randomUUID(), premiumTested: true, normalDisposition: "keep", normalKept: true };
  assert.equal(cardOperationSchema.safeParse(complete).success, true);
  assert.equal(cardOperationSchema.safeParse({ ...complete, normalReturned: true }).success, false);
  assert.equal(cardOperationSchema.safeParse({ ...complete, normalKept: false }).success, false);
  assert.equal(cardOperationSchema.safeParse({ ...complete, normalKept: undefined }).success, false);
  assert.equal(cardOperationSchema.safeParse({ ...complete, normalDisposition: "recycle", normalReturned: true }).success, false);
  assert.equal(cardOperationSchema.safeParse({ ...complete, premiumTested: false }).success, false);
  const legacy = cardOperationSchema.parse({ action: "complete", requestId: randomUUID(), upgradeId: randomUUID(), premiumTested: true, normalReturned: true });
  assert.ok(legacy.action === "complete" && legacy.normalDisposition === "recycle");
  const restore = { action: "restore", requestId: randomUUID(), upgradeId: randomUUID(), normalKept: true };
  assert.equal(cardOperationSchema.safeParse(restore).success, true);
  assert.equal(cardOperationSchema.safeParse({ ...restore, normalKept: false }).success, false);
  assert.equal(cardOperationSchema.safeParse({ ...restore, driverId: "another-driver" }).success, false);
});
