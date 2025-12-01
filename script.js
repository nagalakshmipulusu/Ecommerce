"use strict";
// Element References
const productscontainer = document.getElementById("product-container");
//const mycartElement = document.getElementById("my-cart");
const cartsContainer = document.getElementById("cartContainer");
const feedbackElement = document.getElementById("feedback");
const clearcartbtn = document.getElementById("clearcart");
const sortbypricebtn = document.getElementById("sortbyprice");

//default products 
const products = [
    {
        id:1,
        image:"laptop.png",
        alttext:"Laptop place a table",
        name: "Laptop",
        price: 20000,
    },

    {
        id:2,
        image:"phone.png",
        alttext:"Laptop place a table",
        name: "Phone",
        price: 15000,
    

    },
    
    {
        id:3,
        image:"Tablet.png",
        alttext:"Laptop place a table",
        name: "Tablet",
        price: 18000,
    },
    {
        id:4,
        image:"smartwatch.png",
        alttext:"Laptop place a table",
        name: "smart watch",
        price: 500,
    },

    {
        id: 5,
        image:"headphones.png",
        alttext:"Laptop place a table",
        name: "headphones",
        price: 5000,
    },
]

// empty cart
const cart = [];

clearcartbtn.addEventListener("click", ()=> {
    console.log("click the button");
    cart.length = 0;
    rendercartdetails();
    updatefeedback("clear the cart", "success", "green") ;

})

sortbypricebtn.addEventListener("click",() =>{
    cart.sort(function(item1, item2){
        return item2.price- item1.price;
    });

     rendercartdetails();
});

function renderproductdetails(){
products.forEach(function (product){
    //<div class="productrow" >
      //<p> Laptop - Rs.50000</p>
      //<button> Add to cart</button>
    //</div>
    //const productrow = `
    //<div class="productrow">
    //<p> ${product.name} - Rs. ${product.price} </p>
     //<button> Add to cart</button>
    //`
    //productscontainer.insertAdjacentHTML("beforeend", productrow);
    //mycartElement.textContent = "My Cart";
   //mycartElement.innerHTML = "<b>My Cart</b>" 

const divElement = document.createElement("div");
divElement.className = "productrow";
divElement.innerHTML = `
<img src = "${product.image}" alt="${product.alttext}">
<p>${product.name} - Rs. ${product.price} </p>
    <button onclick="addtocart(${product.id})"> Add to cart</button>
`
productscontainer.appendChild(divElement);

});
}

// add to cart details
function addtocart(id){
   const itemaddedCart = cart.some((product) => product.id === id);  // arrow functions  
    if (itemaddedCart)
        {
        updatefeedback("item added already in the cart", "error");
        return ;   
    }
 console.log("clicking the products", id);
 const producttoadd = products.find (function(product){
    return product.id === id;
});
cart.push(producttoadd); // push the products it means  added to the new cart array 
console.log(cart);
rendercartdetails();
updatefeedback(`${producttoadd.name} "item added to the cart"`, "success") ;
}


function rendercartdetails(){
    cartsContainer.innerHTML="";
    cart.forEach(function(product){
    const {id, name, price} = product; // destructuring 
const cartItemrow = `<div class="productrow">
    <p> ${name} - Rs. ${price} </p>
    <button onclick="removeFromCart(${id})""> Remove</button>`
cartsContainer.insertAdjacentHTML("beforeend", cartItemrow);
});
//let totalprice = 0;
//for( let i = 0; i< cart.length; i++){
    //totalprice = totalprice + cart[i].price;
//}
const totalprice = cart.reduce(function(accu, curproduct){
return accu+ curproduct.price;
}, 0);
document.getElementById("totalprice").textContent = `Rs. ${totalprice}`;
}

// remove from cart
function removeFromCart(id){
    console.log(id);
    const product = cart.find((product) => (product.id === id));
    //const updatedcart = cart.filter(function(product){
       // return product.id !== id;
    //})
   const productindex = cart.findIndex((product) => product.id === id);
   cart.splice( productindex, 1);
    //console.log(updatedcart);
    //cart = updatedcart;
    updatefeedback(`${product.name} is removed from the cart`, "error", "red") ;
    rendercartdetails();

}


// used to reset the timrer (user feedback)
let timerid;
function updatefeedback(msg, type){
    clearTimeout(timerid);
    if(type === 'success'){
        feedbackElement.style.color = "green";
    }
    if(type === 'error'){
        feedbackElement.style.color = "red";
    }

    feedbackElement.textContent = msg;
    timerid = setTimeout(function(){
    feedbackElement.style.display = "none";
    },3000);
}

// rendering products
renderproductdetails();



