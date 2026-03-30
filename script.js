let cart={},delivery=0,selectedSizes={};

/* SIZE */
document.querySelectorAll(".sizes").forEach(group=>{
let product=group.dataset.product;

group.querySelectorAll(".size-btn").forEach(btn=>{
btn.onclick=function(){
group.querySelectorAll(".size-btn").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
selectedSizes[product]=btn.textContent;
}
});
});

/* ADD */
function addToCart(name,id){
let qty=parseInt(document.getElementById(id).value);
let size=selectedSizes[name];

if(!size){
alert("اختر المقاس");
return;
}

let key=name+" - "+size;
cart[key]=(cart[key]||0)+qty;
update();
}

/* REMOVE */
function removeItem(key){
delete cart[key];
update();
}

/* PRICE */
function price(q){
if(q==1) return 3200;
if(q==2) return 6000;
if(q==3) return 8400;
return 8400+(q-3)*2800;
}

/* UPDATE */
function update(){
let list=document.getElementById("items");
list.innerHTML="";
let totalQty=0;

for(let i in cart){
totalQty+=cart[i];

let li=document.createElement("li");
li.innerHTML=`${i} × ${cart[i]} <span class="remove" onclick="removeItem('${i}')">✕</span>`;
list.appendChild(li);
}

let total=price(totalQty)+delivery;
document.getElementById("total").textContent=total+" دج";
}

/* DELIVERY */
document.getElementById("delivery").onchange=function(){
delivery=parseInt(this.value)||0;
update();
}

/* ORDER */
function order(e){
e.preventDefault();
document.getElementById("successMsg").textContent="تم تأكيد الطلب، سيتم الاتصال بك قريبًا.";
cart={};
update();
}

/* SCROLL */
function scrollToOrder(){
document.getElementById("order").scrollIntoView({behavior:"smooth"});
}

/* ANIMATION */
let elements=document.querySelectorAll(".fade");

window.addEventListener("scroll",()=>{
elements.forEach(el=>{
let pos=el.getBoundingClientRect().top;
if(pos<window.innerHeight-100){
el.classList.add("show");
}
});
});