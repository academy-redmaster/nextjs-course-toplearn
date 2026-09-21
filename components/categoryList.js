import React from "react";
import CategoryCard from "./categoryCard";
import { getAllCategories } from "@/utils/data";

const CategoriesList = async () => {
  const categories = await getAllCategories();

  return (
    <section className="container mx-auto px-5 py-10">
      <h2 className=" font-serif text-3xl font-semibold tracking-tight">
        Explore by topic
      </h2>
      <p className="mt-2 text-muted-foreground">
        Six threads we keep pulling on.
      </p>

      <div className=" mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} item={category} />
        ))}
      </div>
    </section>
  );
};

export default CategoriesList;
