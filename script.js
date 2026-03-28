let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const products = [
{id:1,name:"Pack (2 Minibon + 2 Minichocobon)",price:29.00,oldPrice:32.50,desc:"Rollos de canela con frosting + relleno de chocolate",img:"img/pack1.png",discount:"-11%"},
{id:2,name:"Pack 12 Bonbites",price:26.00,oldPrice:28.00,desc:"Bonbites clásicos con glaseado",img:"img/pack2.png",discount:"-7%"},
{id:3,name:"Mini Bonbites",price:15.00,oldPrice:18.00,desc:"Porción personal de bonbites",img:"img/pack3.png",discount:"-16%"},
{id:4,name:"Cinnabon Clásico",price:18.00,oldPrice:21.00,desc:"Roll clásico con frosting",img:"img/pack4.jpeg",discount:"-14%"},
{id:5,name:"Cinnabon Chocolate",price:20.00,oldPrice:24.00,desc:"Con relleno de chocolate",img:"img/pack5.jpeg",discount:"-17%"}
];

const cinnabonProducts = [
{id:101,name:"Cinnabon Clásico",price:15,oldPrice:18,desc:"Clásico",img:"img/rollito1.jpeg",discount:"-15%"},
{id:102,name:"Cinnabon Choco",price:17,oldPrice:20,desc:"Chocolate",img:"img/rollito2.jpeg",discount:"-15%"},
{id:103,name:"Mini Cinnabon",price:12,oldPrice:14,desc:"Mini",img:"img/rollito3.jpeg",discount:"-10%"},
{id:104,name:"Cinnabon Caramelo",price:16,oldPrice:19,desc:"Caramelo",img:"img/rollito4.jpeg",discount:"-15%"},
{id:105,name:"Cinnabon Pack",price:25,oldPrice:30,desc:"Pack",img:"img/rollito5.jpeg",discount:"-20%"}
];

const chillatasProducts = [
{id:201,name:"Chillata Fresa",price:12,oldPrice:15,desc:"Fresa",img:"img/drink1.jpeg",discount:"-20%"},
{id:202,name:"Chillata Mango",price:12,oldPrice:15,desc:"Mango",img:"img/drink2.jpeg",discount:"-20%"},
{id:203,name:"Chillata Oreo",price:14,oldPrice:17,desc:"Oreo",img:"img/drink3.jpeg",discount:"-18%"},
{id:204,name:"Chillata Chocolate",price:13,oldPrice:16,desc:"Chocolate",img:"img/drink4.jpeg",discount:"-18%"},
{id:205,name:"Chillata Vainilla",price:12,oldPrice:15,desc:"Vainilla",img:"img/drink5.jpeg",discount:"-20%"}
];

const container = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

/* 🔥 TEMPLATE ÚNICO DE CARD */
function createCard(p){
const item = carrito.find(x=>x.id===p.id);

return `
<div class="discount">${p.discount}</div>
<img src="${p.img}" class="product-img">

<div class="info">
<h3>${p.name}</h3>
<p class="desc">${p.desc}</p>

<div class="price">

  <div class="price-info">
    <span class="new">S/ ${p.price}</span>
    <span class="old">S/ ${p.oldPrice}</span>
  </div>

  <div class="actions">

    <button class="add-btn" style="${item ? 'display:none' : ''}" onclick="activateCounter(${p.id})">+</button>

    <div class="counter ${item ? '' : 'hidden'}" id="counter-${p.id}">
      <button onclick="decreaseProduct(${p.id})">−</button>
      <span id="qty-${p.id}">${item ? item.qty : 1}</span>
      <button onclick="increaseProduct(${p.id})">+</button>
    </div>

  </div>

</div>
</div>
`;
}

/* RENDER GENERAL */
function renderSection(productsArray, containerId){
const cont = document.getElementById(containerId);
if(!cont) return;

cont.innerHTML="";

productsArray.forEach(p=>{
const div=document.createElement("div");
div.classList.add("card");
div.innerHTML = createCard(p);
cont.appendChild(div);
});
}

/* INICIALIZAR */
renderSection(products,"products");
renderSection(cinnabonProducts,"products-cinnabon");
renderSection(chillatasProducts,"products-chillatas");

/* ACTIVAR CONTADOR */
function activateCounter(id){
const counter = document.getElementById(`counter-${id}`);
const addBtn = counter.parentElement.querySelector(".add-btn");

addBtn.style.display = "none";
counter.classList.remove("hidden");

increaseProduct(id);
}

/* CARRITO */
function saveCart(){
localStorage.setItem("carrito", JSON.stringify(carrito));
}

function updateCart(){
cartItems.innerHTML="";
let subtotal=0;

carrito.forEach((item,index)=>{
subtotal += item.price * item.qty;

const div=document.createElement("div");
div.classList.add("cart-item");

div.innerHTML=`
<img src="${item.img}" width="60">
<div class="cart-info">
<b>${item.name}</b>
<div>
<button onclick="decrease(${index})">-</button>
${item.qty}
<button onclick="increase(${index})">+</button>
</div>
</div>
<div class="cart-prices">
S/ ${(item.price * item.qty).toFixed(2)}
</div>
`;

cartItems.appendChild(div);
});

let totalOld = 0;
carrito.forEach(item=>{
totalOld += item.oldPrice * item.qty;
});

let descuento = totalOld - subtotal;

total.innerHTML=`
<div class="summary">
  <p><span>Total Productos</span><span>S/ ${totalOld.toFixed(2)}</span></p>
  <p><span>Descuentos</span><span>- S/ ${descuento.toFixed(2)}</span></p>
  <p class="subtotal"><span>Subtotal</span><span>S/ ${subtotal.toFixed(2)}</span></p>
</div>
`;

cartCount.textContent = carrito.length;
document.getElementById("cart-total").textContent = "S/ " + subtotal.toFixed(2);
}

/* FUNCIONES */
function increase(index){
carrito[index].qty++;
saveCart();
updateCart();
}

function decrease(index){
carrito[index].qty--;
if(carrito[index].qty <= 0) carrito.splice(index,1);
saveCart();
updateCart();
}

function increaseProduct(id){
let item = carrito.find(p=>p.id===id);

if(item){
item.qty++;
}else{
const product = [...products, ...cinnabonProducts, ...chillatasProducts].find(p=>p.id===id);
carrito.push({...product, qty:1});
item = carrito.find(p=>p.id===id);
}

document.getElementById(`qty-${id}`).textContent = item.qty;

saveCart();
updateCart();
}

function decreaseProduct(id){
let item = carrito.find(p=>p.id===id);
if(!item) return;

item.qty--;

if(item.qty <= 0){
carrito = carrito.filter(p=>p.id !== id);
document.getElementById(`qty-${id}`).textContent = 0;
document.getElementById(`counter-${id}`).classList.add("hidden");

const addBtn = document.querySelector(`#counter-${id}`).parentElement.querySelector(".add-btn");
addBtn.style.display = "block";

}else{
document.getElementById(`qty-${id}`).textContent = item.qty;
}

saveCart();
updateCart();
}

/* PANEL */
document.getElementById("open-cart").onclick=()=>{
document.getElementById("cart-panel").classList.add("active");
};

document.getElementById("close-cart").onclick=()=>{
document.getElementById("cart-panel").classList.remove("active");
};

updateCart();