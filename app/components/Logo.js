import Image from 'next/image';

export default function Logo({ isMobile }) {
  return (
    <div className="w-full">
      <Image
        className={`mx-auto md:mx-0 ${isMobile ? 'md:mt-36 md:block xl:ml-12' : 'hidden'}`}
        src="/pod-logo.svg"
        width={135}
        height={100}
        alt="logo"
      ></Image>
    </div>
  );
}
