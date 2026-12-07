import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Freelance Web Developer Moradabad | Hire Safely – Zentrix",
  description:
    "Thinking of hiring a freelance web developer in Moradabad? Learn the pros, risks, contract checks and when a team like Zentrix Infotech is the safer choice.",
  keywords:
    "freelance web developer Moradabad, hire freelance web developer Moradabad, freelance website developer Moradabad, freelance web designer Moradabad, freelancer vs web development company, freelance developer for small business, local web developer Moradabad, how to hire a freelance web developer, freelance web developer contract, website developer for startups, web development agency vs freelancer, affordable website developer Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/freelance-web-developer-moradabad",
  },

  openGraph: {
    title: "Freelance Web Developer Moradabad | Hire Safely – Zentrix",
    description:
      "Thinking of hiring a freelance web developer in Moradabad? Learn the pros, risks, contract checks and when a team like Zentrix Infotech is the safer choice.",
    url: "https://www.zentrixinfotech.com/moradabad/freelance-web-developer-moradabad",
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
    title: "Freelance Web Developer Moradabad | Hire Safely – Zentrix",
    description:
      "Thinking of hiring a freelance web developer in Moradabad? Learn the pros, risks, contract checks and when a team like Zentrix Infotech is the safer choice.",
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