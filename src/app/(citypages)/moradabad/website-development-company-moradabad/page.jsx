import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development Company Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech is a web development company in Moradabad building custom websites, e-commerce stores and web apps. 250+ projects, 4.7 rating. Get a quote.",
  keywords:
    "web development company Moradabad, web development company in Moradabad, website development company Moradabad, custom web development company, e-commerce web development company Moradabad, web application development company, professional web development company Moradabad, web design and development company, SEO-friendly web development, responsive website development company, web development company near me Moradabad, business website development, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/website-development-company-moradabad",
  },

  openGraph: {
    title: "Web Development Company Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a web development company in Moradabad building custom websites, e-commerce stores and web apps. 250+ projects, 4.7 rating. Get a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/website-development-company-moradabad",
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
    title: "Web Development Company Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a web development company in Moradabad building custom websites, e-commerce stores and web apps. 250+ projects, 4.7 rating. Get a quote.",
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