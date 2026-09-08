export default function HomePage() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-semibold underline text-blue-500 dark:text-red-500">
        Welcome to NextJS course
      </h1>
    </div>
  );
}
export const metadata = {
  title: "Home Page",
};
