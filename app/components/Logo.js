import Image from 'next/image';

export default function Logo({ isMobile }) {
  return (
    <div className="w-full">
      <Image
        className={`mx-auto md:mx-0 ${isMobile ? 'block' : 'md:hidden'}`}
        src="/pod-logo.svg"
        width={100}
        height={100}
        alt="logo"
      ></Image>
    </div>
  );
}
