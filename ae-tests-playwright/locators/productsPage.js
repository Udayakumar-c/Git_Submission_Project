// All Products / Searched Products page
module.exports = {
  allProductsTitle: '.features_items h2.title:has-text("All Products")',
  searchedProductsTitle: '.features_items h2.title:has-text("Searched Products")',
  searchInput: '#search_product',
  searchButton: '#submit_search',
  productNames: '.features_items .productinfo p',

  // by product id (Blue Top = 1, Men Tshirt = 2 ...)
  addToCartById: (id) => `.features_items .productinfo a.add-to-cart[data-product-id="${id}"]`,
  viewProductById: (id) => `a[href="/product_details/${id}"]`,

  // "Added!" popup
  modal: '#cartModal',
  modalViewCart: '#cartModal a[href="/view_cart"]',
  modalContinue: '#cartModal button.close-modal',
};
