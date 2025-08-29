import { cart , findCartQuantity } from '../../data/cart.js'
import { findMatchingProduct , findMatchingDeliveryOption } from '../utils/findMatching.js';
import { formatcurrency } from '../utils/Money.js';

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

    const paymentSummaryHTML = `
        <div class="payment-summary-title">
        Order Summary
        </div>

        <div class="payment-summary-row">
        <div>Items (${findCartQuantity()}):</div>
        <div class="payment-summary-money">$${formatcurrency(productPriceCents)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">$${formatcurrency(shippingPriceCents)}</div>
        </div>

        <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${formatcurrency(totalPriceCentsBeforeTax)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${formatcurrency(taxPriceCent)}</div>
        </div>

        <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">$${formatcurrency(totalPriceCentsAfterTax)}</div>
        </div>

        <button class="place-order-button button-primary">
        Place your order
        </button>
    `;

    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;

} 