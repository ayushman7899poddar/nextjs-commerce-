export const pricewithDiscount = (price: number | string, dis: number | string = 1): number => {
  const discountAmout = Math.ceil((Number(price) * Number(dis)) / 100);
  const actualPrice = Number(price) - discountAmout;
  return actualPrice;
};
