import categories from "./categories";
import {headers} from "next/headers"
export async function GET(request) {
  // const reqHeader = await headers()
  // console.log("🚀 ~ GET ~ reqHeader:", reqHeader.get('test'))
  // const query = request.nextUrl.searchParams;
  // const name = query.get("name");
  // const newCategories = categories.filter((c) => c.name.includes(name));
  // return Response.json(Object.fromEntries(reqHeader.entries()));
  return Response.json(categories);
}

export async function POST(request) {
  const body = await request.json();
  categories.push(body);
  return Response.json(categories);
}
