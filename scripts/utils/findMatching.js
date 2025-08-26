import { products } from "../../data/products.js";
import { cart } from "../../data/cart.js";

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