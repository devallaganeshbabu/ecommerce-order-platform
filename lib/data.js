const products=[
 {id:"p1",sku:"SKU-1001",name:"Wireless Headphones",category:"Electronics",priceCents:8999,stock:42,rating:4.8},
 {id:"p2",sku:"SKU-1002",name:"Mechanical Keyboard",category:"Electronics",priceCents:12999,stock:18,rating:4.7},
 {id:"p3",sku:"SKU-2001",name:"Organic Coffee Beans 1kg",category:"Grocery",priceCents:1899,stock:120,rating:4.9},
 {id:"p4",sku:"SKU-3001",name:"Running Shoes",category:"Fashion",priceCents:11999,stock:7,rating:4.6},
 {id:"p5",sku:"SKU-4001",name:"Ceramic Dinner Set",category:"Home",priceCents:6499,stock:25,rating:4.5},
 {id:"p6",sku:"SKU-5001",name:"Yoga Mat Pro",category:"Fitness",priceCents:3499,stock:0,rating:4.4},
];
const orders=[
 {id:"ORD-1001",customer:"Ava Murphy",status:"PAID",totalCents:21998,items:2,createdAt:"2026-12-20"},
 {id:"ORD-1002",customer:"Liam Byrne",status:"SHIPPED",totalCents:1899,items:1,createdAt:"2026-12-21"},
 {id:"ORD-1003",customer:"Sofia Khan",status:"PENDING",totalCents:11999,items:1,createdAt:"2026-12-22"},
 {id:"ORD-1004",customer:"Noah Doyle",status:"DELIVERED",totalCents:15498,items:3,createdAt:"2026-12-18"},
];
const users=[
 {email:"admin@demo.shop",password:"admin123",role:"ADMIN",name:"Admin"},
 {email:"manager@demo.shop",password:"manager123",role:"MANAGER",name:"Manager"},
 {email:"customer@demo.shop",password:"customer123",role:"CUSTOMER",name:"Customer"},
];
module.exports={products,orders,users};
