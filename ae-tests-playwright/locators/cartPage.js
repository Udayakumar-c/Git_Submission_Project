// Cart page
module.exports = {
  cartTable: '#cart_info_table',
  rows: '#cart_info_table tbody tr[id^="product-"]',
  row: (id) => `#product-${id}`,
  rowName: (id) => `#product-${id} .cart_description h4 a`,
  rowCategory: (id) => `#product-${id} .cart_description p`,
  rowPrice: (id) => `#product-${id} .cart_price p`,
  rowQuantity: (id) => `#product-${id} .cart_quantity button`,
  rowTotal: (id) => `#product-${id} .cart_total_price`,
  deleteButtons: '.cart_quantity_delete',
  emptyCart: '#empty_cart',
  proceedToCheckout: 'a.check_out:has-text("Proceed To Checkout")',
};
