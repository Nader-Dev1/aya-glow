const products = [
{id:1,name:"Hydrating Face Cream",price:25,img:"https://images.unsplash.com/photo-1608248597279-f99d160bfcbc"},
{id:2,name:"Soft Matte Lipstick",price:18,img:"https://images.unsplash.com/photo-1586495777744-4413f21062fa"},
{id:3,name:"Vitamin C Serum",price:30,img:"https://images.unsplash.com/photo-1612817288484-6f916006741a"},
{id:4,name:"Rose Glow Cleanser",price:22,img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348"}
];

const grid=document.getElementById("productGrid");
const cartCount=document.getElementById("cartCount");
const cartPanel=document.getElementById("cartPanel");
const openCart=document.getElementById("openCart");
const closeCart=document.getElementById("closeCart");
const cartItems=document.getElementById("cartItems");
const cartTotal=document.getElementById("cartTotal");

// LOCAL STORAGE
let cart=JSON.parse(localStorage.getItem("cart")) || [];

// SHOW PRODUCTS
products.forEach(product=>{
grid.innerHTML+=`
<div class="product-card">
<img src="${product.img}">
<h4>${product.name}</h4>
<div class="price">$${product.price}</div>
<button class="add-btn" data-id="${product.id}">Add to Cart</button>
</div>`;
});

// OPEN/CLOSE CART
openCart.onclick=()=>cartPanel.classList.add("active");
closeCart.onclick=()=>cartPanel.classList.remove("active");

// ADD TO CART
document.addEventListener("click",e=>{
if(e.target.classList.contains("add-btn")){
let id=e.target.dataset.id;
let item=cart.find(p=>p.id==id);

if(item){
item.qty++;
}else{
let product=products.find(p=>p.id==id);
cart.push({...product,qty:1});
}

saveCart();
renderCart();
}
});

// SAVE CART
function saveCart(){
localStorage.setItem("cart",JSON.stringify(cart));
}

// RENDER CART
function renderCart(){
cartItems.innerHTML="";
let total=0;
let count=0;

cart.forEach(item=>{
total+=item.price*item.qty;
count+=item.qty;

cartItems.innerHTML+=`
<div class="cart-item">
<img src="${item.img}">
<div>
<h4>${item.name}</h4>
<p>$${item.price}</p>

<div class="qty-controls">
<button class="qty-btn minus" data-id="${item.id}">-</button>
<span>${item.qty}</span>
<button class="qty-btn plus" data-id="${item.id}">+</button>
</div>

<div class="remove" data-id="${item.id}">Remove</div>
</div>
</div>`;
});

cartTotal.textContent=total;
cartCount.textContent=count;
}

// PLUS / MINUS / REMOVE
document.addEventListener("click",e=>{
let id=e.target.dataset.id;

if(e.target.classList.contains("plus")){
cart.find(p=>p.id==id).qty++;
}

if(e.target.classList.contains("minus")){
let item=cart.find(p=>p.id==id);
item.qty--;
if(item.qty<=0) cart=cart.filter(p=>p.id!=id);
}

if(e.target.classList.contains("remove")){
cart=cart.filter(p=>p.id!=id);
}

saveCart();
renderCart();
});

// INITIAL LOAD
renderCart();

// CONTACT FORM
const form=document.getElementById("contactForm");
const msg=document.getElementById("formMsg");

form.addEventListener("submit",e=>{
e.preventDefault();
msg.textContent="Message sent successfully 💖";
form.reset();
});
