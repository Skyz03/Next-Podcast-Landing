'use client';
import { useEffect, useState } from 'react';
import Content from './components/Content';
import Form from './components/Form';
import Images from './components/Images';
import Logo from './components/Logo';
import Image from 'next/image';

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
    window.addEventListener('resize', handleResize);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative min-h-screen min-w-full overflow-hidden">
      <div
        className={`relative z-10 min-h-screen p-8 text-center font-chivo text-white md:min-h-screen md:w-[80%] md:text-left xl:w-[50%]`}
        style={
          isMobile
            ? {
                backgroundImage: `url('/image-host-m.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : {}
        }
      >
        {/* Black overlay for opacity */}
        <div className="absolute inset-0 z-0 bg-secondary-darkest opacity-80 md:hidden"></div>

        <Logo className="mt-5" isMobile={true} />

        <div className="absolute z-10 flex flex-col gap-10 md:absolute md:left-0 md:top-1/3 md:bg-secondary-darkest md:p-8 xl:px-20">
          <Logo isMobile={false} />
          <Content />

          {/* Images visible only on mobile screens */}
          <Images isMobile={true} />

          <Form />

          {/* Images visible only on tablet and desktop screens */}
          <Images isMobile={false} />
        </div>
      </div>

      <Image
        className="absolute right-0 top-0 hidden md:block xl:hidden"
        src="/image-host-m.jpg"
        width={500}
        height={500}
        alt="host-tablet"
      />

      <Image
        className="absolute right-0 top-[10%] hidden md:hidden xl:block"
        src="/image-host.jpg"
        width={1000}
        height={500}
        alt="host-desktop"
      />
      <Image
        className="absolute right-0 hidden md:-right-[10%] md:bottom-[5%] md:block xl:bottom-[10%] xl:right-0 xl:block"
        src="/bg-pattern-dots.svg"
        width={200}
        height={100}
        alt="host"
      />
    </div>
  );
}
