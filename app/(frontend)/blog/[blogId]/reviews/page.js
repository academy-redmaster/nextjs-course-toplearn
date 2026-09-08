
const ReviewsPage = async ({params}) => {
  const {blogId} = await params
  return (
    <div>ReviewsPage
      <h1>the blogId is : {blogId}</h1>
    </div>
  )
}

export default ReviewsPage