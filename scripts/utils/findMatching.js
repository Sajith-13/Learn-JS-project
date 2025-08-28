import { products } from "../../data/products.js";
import { cart } from "../../data/cart.js";
import { deliveryOptions } from "../../data/deliveryOptions.js";

export function findMatchingProduct(productId) {

  let matchingProduct;
  
  products.forEach(product => {
    
    if (product.id === productId) {
      
      matchingProduct = product;
    
    }
  });

  return matchingProduct;
}


export function findMatchingItem(productId) {

  let matchingitem;
  
  cart.forEach(item => {
    
    if (item.productId === productId) {
      
      matchingitem = item;
    
    }
  });

  return matchingitem;
}

export function findMatchingDeliveryOption(deliveryOptionsId) {
  
  let deliveryOption;
  
  deliveryOptions.forEach(option => {
    if (option.id === deliveryOptionsId){
      deliveryOption = option;
    }
  })

  return deliveryOption || deliveryOptions[0] ;
}