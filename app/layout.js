import { Roboto } from "next/font/google";
import "./globals.css";
import Topbar from "@/components/topbar";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "800"],
});

export const metadata = {
  title: "Fullstack Weather App",
  description:
    "Fullstack wetaher app using next.js, express.js, mongoose and MongoDB",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.className} antialiased`}>
        <Topbar />

        <div>{children}</div>
      </body>
    </html>
  );
}
