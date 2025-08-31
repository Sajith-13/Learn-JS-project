import { findMatchingItem } from "../scripts/utils/findMatching.js";
function Cart(localLable){
    const cart = {
        cartItems : undefined,

        loadFromLocalStorage() {
            this.cartItems = JSON.parse(localStorage.getItem(localLable)) || [{
            productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity : 3,
            deliveryOptionsId : '1'
            },
            {
            productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
            quantity : 1,
            deliveryOptionsId : '2'
            }];
        },

        addToLocalStorage() {
            localStorage.setItem(localLable, JSON.stringify(this.cartItems))
        },

        findCartQuantity(){
            let cartQuantity = 0;
    
            this.cartItems.forEach( element => {

                cartQuantity += element.quantity;
            });
            
            return cartQuantity;
        },

        addItemsToCart (productId , quantity) {

            let matchingItem = findMatchingItem(productId);

            if (matchingItem) {
                matchingItem.quantity += quantity;
            } else {
                this.cartItems.push({
                    productId,
                    quantity
                });
            }

            this.addToLocalStorage();
        },
        
        removeItemsfromCart(productId ) {
            this.cartItems.forEach((element,index) => {
                if(element.productId === productId) {
        
                    this.cartItems.splice( index, 1)

                }

            });

            this.addToLocalStorage()

        },

        updateQuantity(productId, newQuantity) {

            const matchingItem = findMatchingItem(productId)

            matchingItem.quantity = newQuantity;

            this.addToLocalStorage();
        },

        updatedeliveryOption(productId, deliveryOptionsId) {

            const matchingItem = findMatchingItem(productId);

            matchingItem.deliveryOptionsId = deliveryOptionsId;

            addToLocalStorage();
        }

    };

    return cart;

}

const cart = Cart('cart-oop');

const Bcart = Cart('B-cart-oop');

cart.loadFromLocalStorage();

Bcart.loadFromLocalStorage();