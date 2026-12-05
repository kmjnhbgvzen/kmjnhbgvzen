import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best Digital Marketing Company Moradabad | Zentrix Infotech",
  description:
    "Looking for the best digital marketing company in Moradabad? Use our scorecard to compare agencies, then see what Zentrix Infotech can show you. Call now.",
  keywords:
    "best digital marketing company in Moradabad, best digital marketing company Moradabad, top digital marketing agency Moradabad, how to choose a digital marketing company Moradabad, digital marketing company comparison Moradabad, digital marketing services Moradabad, trusted digital marketing company Moradabad, digital marketing for small business Moradabad, SEO and social media company Moradabad, result oriented digital marketing Moradabad, Zentrix Infotech, digital marketing agency scorecard, marketing agency red flags, digital marketing pilot project, lead generation Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/best-digital-marketing-company-in-moradabad",
  },

  openGraph: {
    title: "Best Digital Marketing Company Moradabad | Zentrix Infotech",
    description:
      "Looking for the best digital marketing company in Moradabad? Use our scorecard to compare agencies, then see what Zentrix Infotech can show you. Call now.",
    url: "https://www.zentrixinfotech.com/moradabad/best-digital-marketing-company-in-moradabad",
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
    title: "Best Digital Marketing Company Moradabad | Zentrix Infotech",
    description:
      "Looking for the best digital marketing company in Moradabad? Use our scorecard to compare agencies, then see what Zentrix Infotech can show you. Call now.",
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