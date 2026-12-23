const {products,orders}=require("./data");
let orderSeq=1005;
function listProducts(q=""){const s=q.toLowerCase();return products.filter(p=>!s||p.name.toLowerCase().includes(s)||p.category.toLowerCase().includes(s)||p.sku.toLowerCase().includes(s));}
function lowStock(threshold=10){return products.filter(p=>p.stock<=threshold);}
function cartTotal(items){return items.reduce((sum,i)=>{const p=products.find(x=>x.id===i.productId);if(!p)throw new Error("Unknown product "+i.productId);if(i.qty<1)throw new Error("Quantity must be >= 1");if(i.qty>p.stock)throw new Error("Insufficient stock for "+p.name);return sum+p.priceCents*i.qty;},0);}
function createOrder(customer,items){const totalCents=cartTotal(items);items.forEach(i=>{products.find(p=>p.id===i.productId).stock-=i.qty;});const order={id:"ORD-"+(orderSeq++),customer,status:"PENDING",totalCents,items:items.reduce((a,i)=>a+i.qty,0),createdAt:new Date().toISOString().slice(0,10)};orders.unshift(order);return order;}
function stats(){return{products:products.length,orders:orders.length,revenueCents:orders.filter(o=>o.status!=="PENDING").reduce((a,o)=>a+o.totalCents,0),lowStock:lowStock().length,outOfStock:products.filter(p=>p.stock===0).length};}
module.exports={listProducts,lowStock,cartTotal,createOrder,stats,orders,products};
