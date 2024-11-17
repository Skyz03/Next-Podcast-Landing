// components/Images.js
import Image from "next/image";

export default function Images({ isMobile }) {
  return (
    <div
      className={`flex flex-wrap justify-center md:justify-start ${
        isMobile
          ? "space-x-2 sm:space-x-4 md:hidden"
          : "hidden md:flex md:gap-10"
      }`}
    >
      <Image
        className="w-14 sm:w-16 md:w-auto "
        src="/spotify.svg"
        width={55}
        height={55}
        alt="Spotify logo"
      />

      <Image
        className="w-14 sm:w-16 md:w-auto "
        src="/apple-podcast.svg"
        width={55}
        height={55}
        alt="Apple Podcast"
      />

      <Image
        className="w-14 sm:w-16 md:w-auto "
        src="/google-podcasts.svg"
        width={150}
        height={55}
        alt="Google Podcasts"
      />

      <Image
        className="w-14 sm:w-16 md:w-auto"
        src="/pocket-casts.svg"
        width={55}
        height={55}
        alt="Pocket Casts"
      />
    </div>
  );
}
