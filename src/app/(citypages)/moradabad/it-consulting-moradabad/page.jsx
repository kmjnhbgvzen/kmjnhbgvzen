import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Consulting in Moradabad | Technology Advice & Strategy",
  description:
    "Need IT consulting in Moradabad? Zentrix Infotech offers honest advice on websites, software, apps, cloud and digital marketing. Book a free consultation.",
  keywords:
    "IT consulting Moradabad, IT consulting services Moradabad, IT consultant in Moradabad, IT consulting company Moradabad, technology consulting Moradabad, digital strategy consulting Moradabad, software consulting Moradabad, website consulting Moradabad, digital transformation Moradabad, IT strategy for small business, IT advisory services, IT roadmap planning, vendor proposal review, cloud consulting Moradabad, mobile app consulting, IT consulting near me",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-consulting-moradabad",
  },

  openGraph: {
    title: "IT Consulting in Moradabad | Technology Advice & Strategy",
    description:
      "Need IT consulting in Moradabad? Zentrix Infotech offers honest advice on websites, software, apps, cloud and digital marketing. Book a free consultation.",
    url: "https://www.zentrixinfotech.com/moradabad/it-consulting-moradabad",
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
    title: "IT Consulting in Moradabad | Technology Advice & Strategy",
    description:
      "Need IT consulting in Moradabad? Zentrix Infotech offers honest advice on websites, software, apps, cloud and digital marketing. Book a free consultation.",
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