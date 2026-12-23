import {NextRequest,NextResponse} from "next/server";
import {listProducts} from "../../../lib/store";
export async function GET(req:NextRequest){const q=req.nextUrl.searchParams.get("q")||"";return NextResponse.json({products:listProducts(q)});}
