let cartBox = document.getElementById("cartItems")

let totalBox = document.getElementById("total")

let cart = JSON.parse(localStorage.getItem("cart")) || []

function drawCart(){

cartBox.innerHTML=""

let total = 0

cart.forEach((item,index)=>{

total += item.price * item.qty

cartBox.innerHTML += `

<div class="cartItem">

<img src="${item.image}">

<h3>${item.name}</h3>

<p>$${item.price}</p>

<div>

<button onclick="decrease(${index})">-</button>

<span>${item.qty}</span>

<button onclick="increase(${index})">+</button>

</div>

<button onclick="removeItem(${index})">Remove</button>

</div>

`

})

totalBox.innerHTML = "Total: $" + total

}

drawCart()


function increase(index){

cart[index].qty++

updateCart()

}

function decrease(index){

if(cart[index].qty > 1){

cart[index].qty--

}

updateCart()

}

function removeItem(index){

cart.splice(index,1)

updateCart()

}

function updateCart(){

localStorage.setItem("cart",JSON.stringify(cart))

drawCart()

}