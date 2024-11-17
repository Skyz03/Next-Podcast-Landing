import { Chivo } from "next/font/google";
import "./globals.css";

const chivo = Chivo({
  subsets: ["latin"],
  weights: ["300", "400", "700"], // Chivo Light, Regular, Bold
  styles: ["normal"], // Define normal style only
});

export const metadata = {
  title: "Next Podcast",
  description: "Using Chivo font with Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${chivo.className} bg-secondary-darkest text-white w-full min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
