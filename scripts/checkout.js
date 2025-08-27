import { cart , removeItemsfromCart , findCartQuantity , updateQuantity} from '../data/cart.js';
import { formatcurrency } from './utils/Money.js';
import { findMatchingProduct } from './utils/findMatching.js';

let cartSummeryHTML ='';

cart.forEach(cartItem => {

    const { productId , quantity} =  cartItem;

    const matchingProduct = findMatchingProduct(productId);

    const { image , name , priceCents } = matchingProduct;

    cartSummeryHTML += `
    <div class="cart-item-container js-cart-item-container-id-${productId}" >
        <div class="delivery-date">
            Delivery date: Tuesday, June 21
        </div>

        <div class="cart-item-details-grid">
            <img class="product-image"
            src="${image}">

            <div class="cart-item-details">
            <div class="product-name">
                ${name}
            </div>
            <div class="product-price">
                ${formatcurrency(priceCents)}
            </div>
            <div class="product-quantity">
                <span>
                Quantity: <span class="quantity-label js-quantity-label-${productId}">${quantity}</span>
                </span>
                <span class="update-quantity-link link-primary js-update-quantity-link js-update-quantity-${productId}" data-product-id="${productId}">
                Update
                </span>
                <input class='quantity-input js-quantity-input js-quantity-input-${productId}' data-product-id="${productId}">
                <span class='save-quantity-link link-primary js-save-quantity-link js-save-quantity-${productId}' data-product-id="${productId}">
                save
                </span>
                <span class="delete-quantity-link link-primary js-delete-quantity-link" data-product-id="${productId}">
                Delete
                </span>
            </div>
            </div>

            <div class="delivery-options">
            <div class="delivery-options-title">
                Choose a delivery option:
            </div>
            <div class="delivery-option">
                <input type="radio" checked
                class="delivery-option-input"
                name="delivery-option-${productId}">
                <div>
                <div class="delivery-option-date">
                    Tuesday, June 21
                </div>
                <div class="delivery-option-price">
                    FREE Shipping
                </div>
                </div>
            </div>
            <div class="delivery-option">
                <input type="radio"
                class="delivery-option-input"
                name="delivery-option-${productId}">
                <div>
                <div class="delivery-option-date">
                    Wednesday, June 15
                </div>
                <div class="delivery-option-price">
                    $4.99 - Shipping
                </div>
                </div>
            </div>
            <div class="delivery-option">
                <input type="radio"
                class="delivery-option-input"
                name="delivery-option-${productId}">
                <div>
                <div class="delivery-option-date">
                    Monday, June 13
                </div>
                <div class="delivery-option-price">
                    $9.99 - Shipping
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
    `;
});

function setCheckOutComponent(){

    document.querySelector('.js-checkout-quantity').innerHTML = `${findCartQuantity()} items`

}

function handleSaveButton(button){

    const { productId } = button.dataset;

    const newQuantity = document.querySelector(`.js-quantity-input-${productId}`).value;

    if((+newQuantity >= 0) & (+newQuantity <= 1000)) {
            
        updateQuantity(productId, +newQuantity);
        
        document.querySelector(`.js-quantity-label-${productId}`).innerHTML = +newQuantity;

        document.querySelector(`.js-cart-item-container-id-${productId}`).classList.remove('is-editing-quantity');

        setCheckOutComponent();

        return;
    }

    alert("Quantity can not be less than 0 or more that 1000");
    
    document.querySelector(`.js-quantity-input-${productId}`).value = "";

}

setCheckOutComponent();

document.querySelector('.js-order-summary').innerHTML = cartSummeryHTML;

document.querySelectorAll('.js-delete-quantity-link').forEach(button => {
    
    button.addEventListener('click', () => {
        
        const { productId } = button.dataset;

        removeItemsfromCart(productId);
        
        setCheckOutComponent();

        document.querySelector(`.js-cart-item-container-id-${productId}`).remove();

    });

});

document.querySelectorAll('.js-update-quantity-link').forEach(button => {
    
    button.addEventListener('click', () =>{

        const { productId } = button.dataset;

        document.querySelector(`.js-cart-item-container-id-${productId}`).classList.add('is-editing-quantity');
        
    })
});

document.querySelectorAll('.js-save-quantity-link').forEach(button => {

    button.addEventListener('click', () =>{

        handleSaveButton(button);

    })

});

document.querySelectorAll('.js-quantity-input').forEach(input => {

    input.addEventListener('keydown', event =>{
        
        if(event.key === 'Enter') {

            handleSaveButton(input);

        }

    });
})