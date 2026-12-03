import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services Moradabad | Web, Software, Apps & Marketing",
  description:
    "Explore IT services in Moradabad by business stage: websites, custom software, apps, cloud and digital marketing from Zentrix Infotech. Book a consultation.",
  keywords:
    "IT services Moradabad, IT services in Moradabad, IT company Moradabad, IT solutions Moradabad, IT services company in Moradabad, IT solutions for small business, web development Moradabad, custom software development Moradabad, mobile app development Moradabad, cloud solutions Moradabad, digital marketing Moradabad, UI/UX design Moradabad, IT services for startups, IT services for exporters, IT services for hospitals, IT services cost factors",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-moradabad",
  },

  openGraph: {
    title: "IT Services Moradabad | Web, Software, Apps & Marketing",
    description:
      "Explore IT services in Moradabad by business stage: websites, custom software, apps, cloud and digital marketing from Zentrix Infotech. Book a consultation.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-moradabad",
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
    title: "IT Services Moradabad | Web, Software, Apps & Marketing",
    description:
      "Explore IT services in Moradabad by business stage: websites, custom software, apps, cloud and digital marketing from Zentrix Infotech. Book a consultation.",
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