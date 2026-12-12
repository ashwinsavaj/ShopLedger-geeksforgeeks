const test = require('node:test');
const assert = require('node:assert');

const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const items = [
  { id: 1, sku: 'GRN-001', name: 'Rice', hsn: '1006', price: 640, qty: 1 },
  { id: 8, sku: 'BEV-001', name: 'Tea', hsn: '0902', price: 140, qty: 2 }
];

function orderWithCoupon(coupon) {
  const totals = pricing.computeTotals(items, coupon);
  return {
    id: 2001,
    items: items,
    coupon: coupon,
    subtotal: totals.subtotal,
    discount: totals.discount,
    tax: totals.tax,
    total: totals.total
  };
}

test('invoice GST follows the HSN slabs stored on order lines', function () {
  const order = orderWithCoupon('');
  const figures = invoice.computeInvoiceFigures(order);

  assert.deepStrictEqual(figures.tax, order.tax);
  assert.deepStrictEqual(figures.rows.map(function (row) { return row.gstPercent; }), [5, 18]);
});

test('invoice discount and GST match the order pricing calculation', function () {
  const order = orderWithCoupon('SAVE10');
  const figures = invoice.computeInvoiceFigures(order);

  assert.deepStrictEqual(figures.subtotal, order.subtotal);
  assert.deepStrictEqual(figures.discount, order.discount);
  assert.deepStrictEqual(figures.tax, order.tax);
  assert.deepStrictEqual(figures.total, order.total);
});
