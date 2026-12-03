import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Support Services in Moradabad | Website, Software & Cloud",
  description:
    "Need reliable IT support services in Moradabad? Zentrix Infotech provides website, software, app and cloud support with quick fixes and local help. Call today.",
  keywords:
    "IT support services Moradabad, IT support company Moradabad, IT support in Moradabad, technical support services Moradabad, IT maintenance services Moradabad, IT services in Moradabad, website maintenance Moradabad, website support services Moradabad, software support Moradabad, mobile app support Moradabad, cloud support Moradabad, website security and malware removal, annual maintenance contract IT, IT support for small business, IT support near me Moradabad, technical troubleshooting services",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-support-services-moradabad",
  },

  openGraph: {
    title: "IT Support Services in Moradabad | Website, Software & Cloud",
    description:
      "Need reliable IT support services in Moradabad? Zentrix Infotech provides website, software, app and cloud support with quick fixes and local help. Call today.",
    url: "https://www.zentrixinfotech.com/moradabad/it-support-services-moradabad",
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
    title: "IT Support Services in Moradabad | Website, Software & Cloud",
    description:
      "Need reliable IT support services in Moradabad? Zentrix Infotech provides website, software, app and cloud support with quick fixes and local help. Call today.",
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