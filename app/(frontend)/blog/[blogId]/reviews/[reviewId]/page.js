"use client";
import { useParams } from "next/navigation";
import React, { use } from "react";

// const ReviewsDetailsPage = async ({ params }) => {
const ReviewsDetailsPage =  ({ params }) => {
  // const { blogId, reviewId } = await params;
  // const {blogId, reviewId} = useParams()
  const {blogId, reviewId} = use(params)
  return (
    <div>
      <h1>ReviewsDetailsPage</h1>
      <h2>the blogId is : {blogId}</h2>
      <h2>the reviewId is : {reviewId}</h2>
    </div>
  );
};

export default ReviewsDetailsPage;
