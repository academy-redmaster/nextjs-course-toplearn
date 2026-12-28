export async function GET(request, context) {
  const reqHeader = new Headers(request.headers)
  // console.log("🚀 ~ GET ~ reqHeader:", reqHeader)
  const reqAccept = reqHeader.get( 'test')
  // console.log("🚀 ~ GET ~ reqAccept:", reqAccept)
  return Response.json({ message: "Hello, Next.js!" },{
    status:201,
    headers:{
      "test":"nextjs"
    }
  });
  // return new Response(reqAccept)
}

export async function POST(request) {
  const data = await request.json();
  return new Response(JSON.stringify(data));
}
