import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services in Moradabad | Web, Software & Digital Marketing",
  description:
    "Looking for IT services in Moradabad? Zentrix Infotech offers web development, custom software, mobile apps, UI/UX, cloud and digital marketing. Call now.",
  keywords:
    "IT services in Moradabad, IT company in Moradabad, IT solutions company Moradabad, IT services company Moradabad, software and web development Moradabad, website development Moradabad, custom software development Moradabad, mobile app development Moradabad, UI/UX design Moradabad, cloud solutions Moradabad, digital marketing Moradabad, SEO services Moradabad, affordable IT services, IT services for small business, IT services for exporters",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-in-moradabad",
  },

  openGraph: {
    title: "IT Services in Moradabad | Web, Software & Digital Marketing",
    description:
      "Looking for IT services in Moradabad? Zentrix Infotech offers web development, custom software, mobile apps, UI/UX, cloud and digital marketing. Call now.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-in-moradabad",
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
    title: "IT Services in Moradabad | Web, Software & Digital Marketing",
    description:
      "Looking for IT services in Moradabad? Zentrix Infotech offers web development, custom software, mobile apps, UI/UX, cloud and digital marketing. Call now.",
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