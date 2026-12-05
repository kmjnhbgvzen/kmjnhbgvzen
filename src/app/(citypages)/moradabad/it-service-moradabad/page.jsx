import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Service in Moradabad | Web, Software, Apps & Cloud",
  description:
    "Looking for IT service in Moradabad? Zentrix Infotech offers web development, software, mobile apps, UI/UX, cloud and digital marketing. Call +91 72488 00839.",
  keywords:
    "IT service Moradabad, IT services in Moradabad, IT company in Moradabad, IT solutions Moradabad, website development Moradabad, software development Moradabad, mobile app development Moradabad, cloud solutions Moradabad, digital marketing Moradabad, affordable IT services Moradabad, IT service for small business, IT service for startups, business software solutions, UI/UX design services, cloud deployment and migration, local SEO and website optimization, IT company near me",

  alternates: {
    canonical: "https://www.zentrixinfotech.com/moradabad/it-service-moradabad",
  },

  openGraph: {
    title: "IT Service in Moradabad | Web, Software, Apps & Cloud",
    description:
      "Looking for IT service in Moradabad? Zentrix Infotech offers web development, software, mobile apps, UI/UX, cloud and digital marketing. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/it-service-moradabad",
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
    title: "IT Service in Moradabad | Web, Software, Apps & Cloud",
    description:
      "Looking for IT service in Moradabad? Zentrix Infotech offers web development, software, mobile apps, UI/UX, cloud and digital marketing. Call +91 72488 00839.",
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