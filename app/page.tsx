import {listProducts,stats,orders} from "../lib/store";
const eur=(c:number)=>"€"+(c/100).toFixed(2);
export default function Home(){
 const s=stats();const products=listProducts();
 return(<main style={{maxWidth:1100,margin:"0 auto",padding:"40px 20px"}}>
  <p style={{color:"#f59e0b",letterSpacing:2,fontWeight:700}}>FULL-STACK PORTFOLIO PROJECT</p>
  <h1 style={{fontSize:44,margin:"8px 0"}}>E-Commerce Order Platform</h1>
  <p style={{color:"#9fb0c3",maxWidth:720}}>Product catalog, cart &amp; orders, inventory tracking and an admin dashboard with role-based access — Next.js, TypeScript, Node REST APIs, PostgreSQL + Prisma, Docker, Kubernetes and GitHub Actions CI/CD.</p>
  <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:14,margin:"28px 0"}}>
   {[["Products",s.products],["Orders",s.orders],["Revenue",eur(s.revenueCents)],["Low stock",s.lowStock],["Out of stock",s.outOfStock]].map(([k,v])=>(
    <div key={String(k)} style={{background:"#121a29",border:"1px solid #22314a",borderRadius:14,padding:18}}><div style={{color:"#8ea3bd",fontSize:13}}>{k}</div><div style={{fontSize:28,fontWeight:800}}>{v}</div></div>))}
  </section>
  <h2>Product catalog</h2>
  <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:14}}>
   {products.map((p:any)=>(<article key={p.id} style={{background:"#121a29",border:"1px solid #22314a",borderRadius:14,padding:18}}>
    <div style={{color:"#f59e0b",fontSize:12,fontWeight:700}}>{p.category} · {p.sku}</div>
    <h3 style={{margin:"8px 0"}}>{p.name}</h3>
    <div style={{display:"flex",justifyContent:"space-between"}}><strong>{eur(p.priceCents)}</strong><span style={{color:p.stock===0?"#f87171":p.stock<=10?"#fbbf24":"#34d399"}}>{p.stock===0?"Out of stock":p.stock+" in stock"}</span></div>
    <div style={{color:"#8ea3bd",marginTop:6}}>★ {p.rating}</div></article>))}
  </section>
  <h2 style={{marginTop:36}}>Recent orders (admin)</h2>
  <div style={{background:"#121a29",border:"1px solid #22314a",borderRadius:14,padding:18}}>
   {orders.map((o:any)=>(<div key={o.id} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #1e2a3f"}}><span>{o.id} · {o.customer}</span><span>{o.status}</span><strong>{eur(o.totalCents)}</strong></div>))}
  </div>
  <p style={{color:"#8ea3bd",marginTop:24}}>API: <code>/api/products</code> · <code>/api/orders</code> · <code>/api/health</code> · Demo login: admin@demo.shop / admin123 (ADMIN), manager@demo.shop (MANAGER), customer@demo.shop (CUSTOMER)</p>
 </main>);
}
