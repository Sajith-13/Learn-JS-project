import { cart } from '../../data/cart.js'
import { findMatchingProduct , findMatchingDeliveryOption } from '../utils/findMatching.js';

export function renderPaymentSummary(){

    let productPriceCents = 0;
    let shippingPriceCents = 0;

    cart.forEach(cartItem => {
        const matchingProduct = findMatchingProduct(cartItem.productId);
        productPriceCents += matchingProduct.priceCents * cartItem.quantity;

        const matchingDeliveryOption =findMatchingDeliveryOption(cartItem.deliveryOptionsId);

        shippingPriceCents += matchingDeliveryOption.priceCents;
    });

    const totalPriceCentsBeforeTax = productPriceCents + shippingPriceCents;

    const taxPriceCent = totalPriceCentsBeforeTax * 0.1;

    const totalPriceCentsAfterTax = totalPriceCentsBeforeTax + taxPriceCent;
} 