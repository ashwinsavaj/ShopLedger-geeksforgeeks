const test = require('node:test');
const assert = require('node:assert');

const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

function product(stock, reserved) {
  return {
    id: 7,
    sku: 'SKU-7',
    name: 'Rice',
    hsn: '1006',
    price: 42,
    stock: stock,
    reserved: reserved
  };
}

test('CURRENT BEHAVIOUR: inventory.check rejects qty 2 when sellable stock is 1', function () {
  const products = [product(1, 0)];
  assert.deepStrictEqual(inventory.check(products, [{ id: 7, qty: 2 }]), {
    ok: false,
    msg: 'Rice is out of stock (1 sellable available)'
  });
});

test('CURRENT BEHAVIOUR: inventory.check accepts qty 0 when sellable stock is 1', function () {
  const products = [product(1, 0)];
  assert.deepStrictEqual(inventory.check(products, [{ id: 7, qty: 0 }]), { ok: true });
});

test('inventory.check allows exactly the last sellable unit, but never more', function () {
  const products = [product(1, 0)];

  assert.deepStrictEqual(inventory.check(products, [{ id: 7, qty: 1 }]), { ok: true });
  assert.deepStrictEqual(inventory.check(products, [{ id: 7, qty: 2 }]).ok, false);
});

test('inventory.check allows exactly stock minus reservations', function () {
  const products = [product(4, 3)];

  assert.deepStrictEqual(inventory.check(products, [{ id: 7, qty: 1 }]), { ok: true });
  assert.deepStrictEqual(inventory.check(products, [{ id: 7, qty: 2 }]).ok, false);
});

test('orders.cancel restores pending-order stock exactly once', function () {
  const item = {
    id: 7,
    sku: 'SKU-7',
    name: 'Rice',
    hsn: '1006',
    price: 42,
    qty: 1
  };
  const db = {
    products: [product(5, 2)],
    orders: [{
      id: 1001,
      status: 'pending',
      paymentMode: 'cash',
      items: [item],
      total: 42
    }]
  };
  const before = { stock: db.products[0].stock, reserved: db.products[0].reserved };

  inventory.reserve(db.products, [item]);
  const afterReserve = { stock: db.products[0].stock, reserved: db.products[0].reserved };

  const result = orders.cancel(db, 1001, 'Test cancellation');
  const afterCancel = { stock: db.products[0].stock, reserved: db.products[0].reserved };
  const repeatResult = orders.cancel(db, 1001, 'Repeat cancellation');
  const afterRepeatCancel = { stock: db.products[0].stock, reserved: db.products[0].reserved };

  assert.deepStrictEqual(before, { stock: 5, reserved: 2 });
  assert.deepStrictEqual(afterReserve, { stock: 4, reserved: 2 });
  assert.deepStrictEqual(result.ok, true);
  assert.deepStrictEqual(afterCancel, { stock: 5, reserved: 2 });
  assert.deepStrictEqual(repeatResult.ok, false);
  assert.deepStrictEqual(afterRepeatCancel, { stock: 5, reserved: 2 });
});
