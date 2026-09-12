import HeroHeader from "@/components/heroHeader";

export default function HomePage() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-6">
      <HeroHeader />
    </div>
  );
}
export const metadata = {
  title: "Home Page",
};
