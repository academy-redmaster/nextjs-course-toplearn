import HeroHeader from "@/components/heroHeader";
import FAQSection from "@/components/faqSection";
import CategoriesList from "@/components/categoryList";
import BlogList from "@/components/blogList";
import { Suspense } from "react";
import SpinnerComponent from "@/components/spinner";

export default async function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroHeader />
        {/* Latest Blog section */}
        <Suspense fallback={<SpinnerComponent />}>
          <BlogList />
        </Suspense>
        {/* Categories section*/}
        <Suspense fallback={<SpinnerComponent />}>
          <CategoriesList />
        </Suspense>
        {/* FAQ section */}
        <FAQSection />
      </main>
    </div>
  );
}
export const metadata = {
  title: "Home Page",
};
