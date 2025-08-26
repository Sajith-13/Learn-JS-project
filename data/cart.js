export const cart = JSON.parse(localStorage.getItem('cart')) || [{
  productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity : 3
},
{
  productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity : 1
}];

function addToLocalStorage() {

  localStorage.setItem('cart', JSON.stringify(cart))

}

export function findCartQuantity(){

  let cartQuantity = 0;
  
  cart.forEach( element => {

    cartQuantity += element.quantity;
  
  });

  return cartQuantity;
}

export function addItemsToCart(productId , quantity) {

  let matchingItem;

  cart.forEach(item => {
    if (productId === item.productId) {
      matchingItem=item;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({
      productId,
      quantity
    });
  }

  addToLocalStorage()
}

export function removeItemsfromCart(productId ) {
  cart.forEach((element,index) => {
    if(element.productId === productId) {
      
      cart.splice( index, 1)

    }

  });

  addToLocalStorage()

}