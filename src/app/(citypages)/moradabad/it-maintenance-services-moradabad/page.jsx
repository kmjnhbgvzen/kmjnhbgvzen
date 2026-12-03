import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Maintenance Services in Moradabad | Website & Software",
  description:
    "Need IT maintenance services in Moradabad? Zentrix Infotech provides website, software, app and cloud maintenance with updates, backups and security checks.",
  keywords:
    "IT maintenance services Moradabad, IT maintenance company Moradabad, website maintenance services Moradabad, software maintenance services Moradabad, IT support services Moradabad, annual maintenance contract Moradabad, website maintenance and support, mobile app maintenance, cloud hosting maintenance, website security and malware removal, website backup service, IT maintenance for small business, AMC for website, preventive IT maintenance, IT maintenance near me",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-maintenance-services-moradabad",
  },

  openGraph: {
    title: "IT Maintenance Services in Moradabad | Website & Software",
    description:
      "Need IT maintenance services in Moradabad? Zentrix Infotech provides website, software, app and cloud maintenance with updates, backups and security checks.",
    url: "https://www.zentrixinfotech.com/moradabad/it-maintenance-services-moradabad",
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
    title: "IT Maintenance Services in Moradabad | Website & Software",
    description:
      "Need IT maintenance services in Moradabad? Zentrix Infotech provides website, software, app and cloud maintenance with updates, backups and security checks.",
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