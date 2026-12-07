import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Moradabad Web Developer | Hire a Team – Zentrix Infotech",
  description:
    "Need a web developer in Moradabad? Learn what a developer does, freelancer vs agency, and how to hire. Zentrix Infotech builds fast websites and web apps.",
  keywords:
    "Moradabad web developer, web developer in Moradabad, hire web developer Moradabad, website developer Moradabad, freelance web developer Moradabad, professional web developer Moradabad, custom website developer Moradabad, web developer vs web design agency, e-commerce web developer Moradabad, full stack web developer Moradabad, web application developer Moradabad, how to hire a web developer, Zentrix Infotech",

  alternates: {
    canonical: "https://www.zentrixinfotech.com/moradabad/moradabad-web-developer",
  },

  openGraph: {
    title: "Moradabad Web Developer | Hire a Team – Zentrix Infotech",
    description:
      "Need a web developer in Moradabad? Learn what a developer does, freelancer vs agency, and how to hire. Zentrix Infotech builds fast websites and web apps.",
    url: "https://www.zentrixinfotech.com/moradabad/moradabad-web-developer",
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
    title: "Moradabad Web Developer | Hire a Team – Zentrix Infotech",
    description:
      "Need a web developer in Moradabad? Learn what a developer does, freelancer vs agency, and how to hire. Zentrix Infotech builds fast websites and web apps.",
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