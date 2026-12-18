// Checkout page (address + order review)
module.exports = {
  deliveryAddress: '#address_delivery',
  billingAddress: '#address_invoice',
  addrName: '#address_delivery .address_firstname',
  addrLines: '#address_delivery .address_address1',
  addrCityStateZip: '#address_delivery .address_city',
  addrCountry: '#address_delivery .address_country_name',
  addrPhone: '#address_delivery .address_phone',
  orderReview: '#cart_info',
  comment: 'textarea[name="message"]',
  placeOrder: 'a[href="/payment"]',
};
