import { findCartQuantity } from "../../data/cart.js";

export function renderCheckoutHeader() {
    const checkoutHTML = `
    Checkout (<a class="return-to-home-link js-checkout-quantity"
            href="amazon.html">${findCartQuantity()} items</a>)
    `
    document.querySelector('.js-checkout-header-middle-section').innerHTML = checkoutHTML;
}
