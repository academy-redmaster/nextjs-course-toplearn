export default async function BlogImagePage({params}){
  const id = (await params).slug
  console.log("🚀 ~ BlogImagePage ~ id:", id[1])
  return(
    <div>
      <h1>blog image page</h1>
    </div>
  )
}