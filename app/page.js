"use client";
import { useEffect, useState } from "react";
import Content from "./components/Content";
import Form from "./components/Form";
import Images from "./components/Images";
import Logo from "./components/Logo";
import Image from "next/image";

export default function MainLayout() {
  const [isMobile, setIsMobile] = useState(false);

  // Use useEffect to check for the screen width on the client side
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Set to true if screen width is less than 768px (mobile)
    };

    // Check on initial load
    handleResize();

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative">
      <div
        className={`relative  p-8 text-center md:text-left w-full text-white font-chivo bg-gray-900 md:w-[65%] z-10`}
        style={
          isMobile
            ? {
                backgroundImage: `url('/image-host-m.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        {/* Black overlay for opacity */}
        <div className="absolute inset-0 bg-secondary-darkest opacity-80 z-0"></div>

        <div className="flex flex-col gap-10 relative z-10">
          <Logo />
          <Content />

          {/* Images visible only on mobile screens */}
          <Images isMobile={true} />

          <Form />

          {/* Images visible only on tablet and desktop screens */}
          <Images isMobile={false} />
        </div>
      </div>

      <Image
        className="hidden md:block absolute right-0 top-0"
        src="/image-host-m.jpg"
        width={500}
        height={500}
        alt="host"
      />
    </div>
  );
}
