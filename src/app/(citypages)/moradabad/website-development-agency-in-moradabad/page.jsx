import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Moradabad Website Development Company | Zentrix Infotech",
  description:
    "Need a website that brings customers? Zentrix Infotech, a website development company in Moradabad, plans, designs and builds sites that load fast and convert.",
  keywords:
    "website development company in Moradabad, Moradabad website development company, website developers in Moradabad, new website for business Moradabad, website redesign Moradabad, website design and development Moradabad, mobile friendly website Moradabad, conversion focused website Moradabad, business website Moradabad, website planning Moradabad, hire website developer Moradabad, Zentrix Infotech, website launch checklist, website brief for developer, website for small business, website that generates leads",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/website-development-agency-in-moradabad",
  },

  openGraph: {
    title: "Moradabad Website Development Company | Zentrix Infotech",
    description:
      "Need a website that brings customers? Zentrix Infotech, a website development company in Moradabad, plans, designs and builds sites that load fast and convert.",
    url: "https://www.zentrixinfotech.com/moradabad/website-development-agency-in-moradabad",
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
    title: "Moradabad Website Development Company | Zentrix Infotech",
    description:
      "Need a website that brings customers? Zentrix Infotech, a website development company in Moradabad, plans, designs and builds sites that load fast and convert.",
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