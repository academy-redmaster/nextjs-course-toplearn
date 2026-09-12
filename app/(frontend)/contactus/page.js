import Image from "next/image";

const ContactUsPage = () => {
  return (
    <div className="min-h-screen w-full flex flex-col gap-4 items-center justify-center">
      ContactUsPage
      <Image
        src="https://toplearn.com/img/course/%D8%A2%D9%85%D9%88%D8%B2%D8%B4_mastering_next.js_16.jpg"
        alt="RedBlog featured story"
        className=" object-cover grayscale transition-all duration-1000 ease-out hover:scale-105 hover:grayscale-0"
        width={500}
        height={500}
        // preload={false}
        // loading="lazy"
        placeholder="blur"
        blurDataURL="/icon.png"
        // overrideSrc="/next.png"
        priority

      />
    </div>
  );
};

export default ContactUsPage;
