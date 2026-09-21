import { notFound } from "next/navigation";

const API_URL = "http://localhost:8080";

export const getAllStories = async () => {
  // await new Promise((resolve) => setTimeout(resolve, 10000));
  const response = await fetch(`${API_URL}/blogs`);
  if (!response.ok) {
    throw new Error("Error get All Stories... try again..");
  }
  return response.json();
};

export const getStory = async (blogId) => {
  const response = await fetch(`${API_URL}/blogs/${blogId}`);
  if (!response.ok) {
    throw new Error(`Error get  Stor. ${blogId} has error.. try again..`);
  }
  return response.json();
};

export const getAllAuthors = async () => {
  const response = await fetch(`${API_URL}/authors`);
  if (!response.ok) {
    notFound();
  }
  return response.json();
};

export const getAllCategories = async () => {
  // await new Promise((resolve) => setTimeout(resolve, 20000));

  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) {
    notFound();
  }
  return response.json();
};
