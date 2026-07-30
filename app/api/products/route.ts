import { NextResponse } from "next/server";
import { getProductsFromDb } from "@/lib/catalog-db";

export async function GET() {
  const products = await getProductsFromDb();
  return NextResponse.json(products);
}
