const {PrismaClient}=require("@prisma/client");const prisma=new PrismaClient();const {products}=require("../lib/data");
async function main(){for(const p of products){await prisma.product.upsert({where:{sku:p.sku},update:{},create:{sku:p.sku,name:p.name,category:p.category,priceCents:p.priceCents,stock:p.stock,rating:p.rating}});}console.log("Seeded",products.length,"products");}
main().finally(()=>prisma.$disconnect());
