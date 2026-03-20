let id = localStorage.getItem("productId")

let product = products.find(p => p.id == id)

let details = document.getElementById("details")

details.innerHTML = `

<img src="${product.image}" width="200" height="200" style="margin-top:20px;margin-left:10px">

<h2 style="margin-left:20px;">${product.name}</h2>

<p style="margin-left:20px;">Price: $${product.price}</p>

<button onclick="addToCart(${product.id})" style="margin-left:20px;">More details..</button>

`