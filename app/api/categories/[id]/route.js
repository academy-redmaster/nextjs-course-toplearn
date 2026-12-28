import { redirect } from "next/navigation";
import categories from "../categories";

export async function GET(request, context) {
  const { id } = await context.params;
  const category = categories.find((c) => c.id === parseInt(id));

  if (!category) {
    // return new Response("category not found....");
    console.log("item not found:)")
    redirect("/api/categories")
  }
  return Response.json(category);
}

export async function PUT(reqeust, context) {
  const { id } = await context.params;
  const body = await reqeust.json()
  console.log("🚀 ~ PUT ~ body:", body)
  console.log("🚀 ~ PUT ~ id:", id);
  const category = categories.find((c) => c.id === parseInt(id));
  if (!category) {
    return new Response("category not found....");
  }
  Object.assign(category, body)
  return Response.json(category);
}

export async function DELETE(reqeust, context) {
  const {id } = await context.params
  const categoryIndex = categories.findIndex(c => c.id === parseInt(id))
  const categoryFind = categories.find(c => c.id === parseInt(id))
  let categoriesNew;
  if(categoryFind){
    categoriesNew = categories.filter(c => c.id !== parseInt(id))
  }
  const newCategories= categories.slice(categoryIndex, 1)
  return Response.json(categoriesNew);
}