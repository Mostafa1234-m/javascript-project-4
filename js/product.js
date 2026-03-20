
let productsBox = document.querySelector("#products")
let userInfo = document.querySelector("#user_info")
let userData = document.querySelector("#user")
let links = document.querySelector("#links")
let badge = document.querySelector(".badge")
let cartProductDiv = document.querySelector(".carts_products div")

let cart = JSON.parse(localStorage.getItem("cart")) || []


function drawProducts(list){

  productsBox.innerHTML=""

  list.forEach((item)=>{

    productsBox.innerHTML += `

    <div class="product">

      <img src="${item.image}">

      <h3>${item.name}</h3>

      <p>$${item.price}</p>

      <button onclick="addToCart(${item.id})">Add To Cart</button>
      <button onclick="openDetails(${item.id})">Details</button>

    </div>

    `
  })
}

drawProducts(products)



function addToCart(id){

  let choosenItem = products.find(p => p.id === id)

  let exist = cart.find(p => p.id === id)

  if(exist){
    exist.qty += 1
  }else{
    cart.push({...choosenItem , qty:1})
  }

  localStorage.setItem("cart",JSON.stringify(cart))

  updateCartUI()

}


function updateCartUI(){

  cartProductDiv.innerHTML = ""

  let totalCount = 0;

  cart.forEach(item=>{
    cartProductDiv.innerHTML += `<p>${item.name} (x${item.qty})</p>`
    
    totalCount += item.qty; 
  })

  badge.style.display ="block";
  badge.innerHTML = totalCount;

}



function openDetails(id){

  localStorage.setItem("productId",id)

  window.location="productDetails.html"
}



let search = document.getElementById("search")

search.addEventListener("keyup",function(){

  let value = search.value.toLowerCase()

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  )

  drawProducts(filtered)

})



if (localStorage.getItem("username")){
  links.remove()
  userInfo.style.display="flex"
  userData.innerHTML = localStorage.getItem("username")
}


let shoppingCartIcon = document.querySelector(".shopping_cart")
let cartsProducts = document.querySelector(".carts_products")

shoppingCartIcon.addEventListener("click", function(){

  if(cart.length > 0){
    cartsProducts.style.display =
      cartsProducts.style.display == "block" ? "none" : "block"
  }

})


updateCartUI()
let logOutBtn = document.querySelector("#logout")
logOutBtn.addEventListener("click", function (){
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html";
    } , 100)
})

function searchByCategory(){

  let category = document.getElementById("categorySelect").value;

  if(category === "all"){
    drawProducts(products);
    return;
  }

  let filtered = products.filter(id =>
    id.category === category
  );

  drawProducts(filtered);
}