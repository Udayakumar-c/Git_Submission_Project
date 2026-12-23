// "Rs. 500" -> 500   (takes the first number, ignores the dot in "Rs.")
const priceToNumber = (text) => {
  const m = String(text).replace(/,/g, '').match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : NaN;
};

module.exports = { priceToNumber };
