import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development Moradabad | Custom Websites – Zentrix",
  description:
    "Web development in Moradabad by Zentrix Infotech: fast, secure, SEO-ready websites and web apps for local and export businesses. Talk to our team today.",
  keywords:
    "web development Moradabad, web development company in Moradabad, website development Moradabad, custom web development Moradabad, web application development Moradabad, web design and development Moradabad, web developers in Moradabad, e-commerce website development Moradabad, responsive website development Moradabad, SEO-friendly website development Moradabad, affordable web development Moradabad, export website development Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-moradabad",
  },

  openGraph: {
    title: "Web Development Moradabad | Custom Websites – Zentrix",
    description:
      "Web development in Moradabad by Zentrix Infotech: fast, secure, SEO-ready websites and web apps for local and export businesses. Talk to our team today.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-moradabad",
    siteName: "Zentrix Infotech",
    images: [
      {
        url: "https://www.zentrixinfotech.com/zentrix_logo.jpg",
        width: 1200,
        height: 630,
        alt: "Zentrix Infotech Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Web Development Moradabad | Custom Websites – Zentrix",
    description:
      "Web development in Moradabad by Zentrix Infotech: fast, secure, SEO-ready websites and web apps for local and export businesses. Talk to our team today.",
    images: ["https://www.zentrixinfotech.com/zentrix_logo.jpg"],
  },

  icons: {
    icon: "/favicon-v2.ico",
  },
};

export default function Page() {
  return (
    <>
      <Banner />
      <Client />
      <Content />
      <WhyChooseUs />
      <LandingServices />
      <Portfolio />
      <LovedByClients />
    </>
  );
}