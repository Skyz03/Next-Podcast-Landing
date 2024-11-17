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
    <div className="relative min-h-screen min-w-full">
      <div
        className={`relative z-10 bg-gray-900 p-8 text-center font-chivo text-white md:h-full md:w-[65%] md:text-left`}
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
        <div className="absolute inset-0 z-0 bg-secondary-darkest opacity-80"></div>

        <div className="relative z-10 flex flex-col gap-10 md:absolute md:left-0 md:top-0 md:bg-red">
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
        className="absolute right-0 top-0 hidden md:block"
        src="/image-host-m.jpg"
        width={500}
        height={500}
        alt="host"
      />
    </div>
  );
}
