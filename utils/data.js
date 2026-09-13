import { notFound } from "next/navigation";

const API_URL = "http://localhost:8080";

export const getAllStories = async () => {
  const response = await fetch(`${API_URL}/blogs`);
  if (!response.ok) {
    notFound();
  }
  return response.json();
};

export const getStory = async (blogId) => {
  const response = await fetch(`${API_URL}/blogs/${blogId}`);
  if (!response.ok) {
    notFound();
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
  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) {
    notFound();
  }
  return response.json();
};
