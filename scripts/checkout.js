import { renderOrderSummary } from './checkout/orderSummary.js'
import { renderPaymentSummary } from './checkout/paymentSummery.js';
import { loadProducts } from '../data/products.js';


new Promise((resolve) =>{
    loadProducts(resolve);
}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
})
/*
loadProducts(() => {
    renderOrderSummary();
    renderPaymentSummary();
})
*/
