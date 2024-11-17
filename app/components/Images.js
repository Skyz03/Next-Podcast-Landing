import Image from "next/image";

export default function Images() {
  return (
    <div className="flex space-x-2 sm:space-x-4 md:space-x-6 flex-wrap justify-center md:justify-start">
      <Image
        className="w-14 sm:w-16 md:w-20 lg:w-24 xl:w-28"
        src="/spotify.svg"
        width={55}
        height={55}
        alt="Spotify logo"
      />

      <Image
        className="w-14 sm:w-16 md:w-20 lg:w-24 xl:w-28"
        src="/apple-podcast.svg"
        width={55}
        height={55}
        alt="Apple Podcast"
      />

      <Image
        className="w-14 sm:w-16 md:w-20 lg:w-24 xl:w-28"
        src="/google-podcasts.svg"
        width={55}
        height={55}
        alt="Google Podcasts"
      />

      <Image
        className="w-14 sm:w-16 md:w-20 lg:w-24 xl:w-28"
        src="/pocket-casts.svg"
        width={55}
        height={55}
        alt="Pocket Casts"
      />
    </div>
  );
}
