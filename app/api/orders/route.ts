import {NextRequest,NextResponse} from "next/server";
import {orders,createOrder} from "../../../lib/store";
import {verify,can} from "../../../lib/auth";
export async function GET(){return NextResponse.json({orders});}
export async function POST(req:NextRequest){
 const auth=req.headers.get("authorization")||"";const user=verify(auth.replace("Bearer ",""));
 if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 if(!can(user.role,"orders:write")&&user.role!=="CUSTOMER")return NextResponse.json({error:"Forbidden"},{status:403});
 try{const body=await req.json();const order=createOrder(body.customer||user.name,body.items||[]);return NextResponse.json({order},{status:201});}
 catch(e:any){return NextResponse.json({error:e.message},{status:400});}
}
