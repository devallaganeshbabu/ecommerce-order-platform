import {NextRequest,NextResponse} from "next/server";
import {login} from "../../../../lib/auth";
export async function POST(req:NextRequest){const{email,password}=await req.json();const r=login(email,password);return r?NextResponse.json(r):NextResponse.json({error:"Invalid credentials"},{status:401});}
