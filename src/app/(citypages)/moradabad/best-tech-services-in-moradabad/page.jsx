import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best Tech Services in Moradabad | Zentrix Infotech",
  description:
    "Find the best tech services in Moradabad: websites, apps, software, cloud and digital marketing matched to real business problems. Call Zentrix Infotech today.",
  keywords:
    "best tech services in Moradabad, tech services Moradabad, technology services company Moradabad, best technology solutions Moradabad, tech solutions for business Moradabad, web and app development Moradabad, software and cloud services Moradabad, digital marketing and tech services Moradabad, tech company near me Moradabad, trusted tech services Moradabad, Zentrix Infotech Moradabad, tech services for small business Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/best-tech-services-in-moradabad",
  },

  openGraph: {
    title: "Best Tech Services in Moradabad | Zentrix Infotech",
    description:
      "Find the best tech services in Moradabad: websites, apps, software, cloud and digital marketing matched to real business problems. Call Zentrix Infotech today.",
    url: "https://www.zentrixinfotech.com/moradabad/best-tech-services-in-moradabad",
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
    title: "Best Tech Services in Moradabad | Zentrix Infotech",
    description:
      "Find the best tech services in Moradabad: websites, apps, software, cloud and digital marketing matched to real business problems. Call Zentrix Infotech today.",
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