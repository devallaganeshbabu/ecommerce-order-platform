const test=require("node:test");const assert=require("node:assert");
const {listProducts,cartTotal,createOrder,stats,lowStock}=require("../lib/store");
const {login,verify,can}=require("../lib/auth");
test("catalog search filters by category/name",()=>{assert.ok(listProducts("coffee").length>=1);assert.ok(listProducts("Electronics").length>=2);});
test("cart total and stock validation",()=>{assert.strictEqual(cartTotal([{productId:"p3",qty:2}]),3798);assert.throws(()=>cartTotal([{productId:"p6",qty:1}]),/Insufficient stock/);});
test("create order decrements stock",()=>{const before=listProducts("keyboard")[0].stock;const o=createOrder("Test",[{productId:"p2",qty:1}]);assert.strictEqual(o.status,"PENDING");assert.strictEqual(listProducts("keyboard")[0].stock,before-1);});
test("RBAC permissions",()=>{assert.ok(can("ADMIN","products:write"));assert.ok(!can("CUSTOMER","products:write"));assert.ok(can("MANAGER","dashboard"));});
test("JWT login/verify",()=>{const r=login("admin@demo.shop","admin123");assert.ok(r.token);assert.strictEqual(verify(r.token).role,"ADMIN");assert.strictEqual(login("admin@demo.shop","wrong"),null);});
test("stats + low stock",()=>{assert.ok(stats().products>=6);assert.ok(lowStock().some(p=>p.stock===0));});
