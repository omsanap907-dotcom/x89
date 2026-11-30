const menuItems=[
{id:1,name:"Veg Grilled Sandwich",cat:"Sandwich",price:40,variants:[{label:"Regular",price:40},{label:"With cheese",price:50}]},
{id:2,name:"Tandoori Sandwich",cat:"Sandwich",price:50,variants:[{label:"Regular",price:50},{label:"With cheese",price:65}]},
{id:3,name:"Club Sandwich",cat:"Sandwich",price:60},
{id:4,name:"Chips Chaat Regular",cat:"Chaat",price:30},
{id:5,name:"Chips Chaat Loaded",cat:"Chaat",price:40},
{id:6,name:"Chips Chaat Large",cat:"Chaat",price:60},
{id:7,name:"Omelet Single",cat:"Egg",price:30},
{id:8,name:"Omelet Double",cat:"Egg",price:40},
{id:9,name:"Single Bhurji",cat:"Egg",price:60},
{id:10,name:"Double Bhurji",cat:"Egg",price:80},
{id:11,name:"Corn Chaat",cat:"Chaat",price:25,variants:[{label:"Regular",price:25},{label:"With cheese",price:35}]},
{id:12,name:"Chai",cat:"Drinks",price:12},
{id:13,name:"Coffee",cat:"Drinks",price:20}
];
let cart={},category="All",payment="Cash";
const menu=document.getElementById("menu"),cats=document.getElementById("cats"),search=document.getElementById("search");
const money=n=>"₹"+n;
function categories(){let all=["All",...new Set(menuItems.map(x=>x.cat))];cats.innerHTML=all.map(c=>'<button class="cat '+(category===c?'active':'')+'" data-cat="'+c+'">'+c+'</button>').join("");cats.querySelectorAll("button").forEach(b=>b.onclick=()=>{category=b.dataset.cat;categories();render()})}
function render(){let q=search.value.toLowerCase();menu.innerHTML=menuItems.filter(x=>(category==="All"||x.cat===category)&&x.name.toLowerCase().includes(q)).map(x=>{let variants=x.variants||[{label:"",price:x.price}];return variants.map(v=>{let key=x.id+"|"+v.label,qty=cart[key]?.qty||0,title=x.name+(v.label&&x.variants?" · "+v.label:"");return '<article class="item"><div><h3>'+title+'</h3><div class="price">'+money(v.price)+'</div></div><div class="qty">'+(qty?'<button data-minus="'+key+'">−</button><b>'+qty+'</b>':'')+'<button class="add" data-add="'+key+'" data-name="'+title+'" data-price="'+v.price+'">'+(qty?'+':"ADD")+'</button></div></article>'}).join("")}).join("");menu.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{let k=b.dataset.add;cart[k]=cart[k]||{name:b.dataset.name,price:+b.dataset.price,qty:0};cart[k].qty++;update()});menu.querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>{let k=b.dataset.minus;if(cart[k]){cart[k].qty--;if(cart[k].qty<=0)delete cart[k];update()}})}
function total(){return Object.values(cart).reduce((a,x)=>a+x.price*x.qty,0)}
function update(){render();let n=Object.values(cart).reduce((a,x)=>a+x.qty,0);document.getElementById("count").textContent=n+" item"+(n===1?"":"s");document.getElementById("cartcount").textContent=n;document.getElementById("total").textContent=money(total());document.getElementById("carttotal").textContent=money(total());document.getElementById("cartitems").innerHTML=Object.entries(cart).map(([k,x])=>'<div class="cartline"><div><b>'+x.name+'</b><div>'+money(x.price)+' each</div></div><div class="qty"><button data-cminus="'+k+'">−</button><b>'+x.qty+'</b><button data-cplus="'+k+'">+</button></div></div>').join("");document.querySelectorAll("[data-cminus]").forEach(b=>b.onclick=()=>{cart[b.dataset.cminus].qty--;if(cart[b.dataset.cminus].qty<=0)delete cart[b.dataset.cminus];update()});document.querySelectorAll("[data-cplus]").forEach(b=>b.onclick=()=>cart[b.dataset.cplus].qty++ && update())}
search.oninput=render;document.getElementById("clear").onclick=()=>{cart={};update()};
document.getElementById("checkout").onclick=()=>{if(total()){document.getElementById("cart").classList.remove("hidden")}};
document.getElementById("closecart").onclick=()=>document.getElementById("cart").classList.add("hidden");
document.querySelectorAll(".pay").forEach(b=>b.onclick=()=>{payment=b.dataset.pay;document.querySelectorAll(".pay").forEach(x=>x.classList.toggle("active",x===b))});
document.getElementById("place").onclick=()=>{if(!total())return;let orderNo=Math.floor(1000+Math.random()*9000);document.getElementById("successdetail").textContent="Order #"+orderNo+" · "+money(total())+" · "+payment;document.getElementById("cart").classList.add("hidden");document.getElementById("success").classList.remove("hidden");cart={};update()};
document.getElementById("neworder").onclick=()=>document.getElementById("success").classList.add("hidden");
categories();update();