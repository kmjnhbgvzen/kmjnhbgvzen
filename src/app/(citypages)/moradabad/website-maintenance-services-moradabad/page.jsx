import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Website Maintenance Services Moradabad | Zentrix",
  description:
    "Website maintenance services in Moradabad. Zentrix Infotech keeps your site secure, fast and up to date with regular care and quick fixes. Get a quote.",
  keywords:
    "website maintenance services Moradabad, website maintenance company Moradabad, website support services, website updates and fixes, website security and backup, website speed optimization, annual website maintenance, website maintenance for small business, ecommerce website maintenance, WordPress and custom website maintenance, website care plan, website AMC services, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/website-maintenance-services-moradabad",
  },

  openGraph: {
    title: "Website Maintenance Services Moradabad | Zentrix",
    description:
      "Website maintenance services in Moradabad. Zentrix Infotech keeps your site secure, fast and up to date with regular care and quick fixes. Get a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/website-maintenance-services-moradabad",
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
    title: "Website Maintenance Services Moradabad | Zentrix",
    description:
      "Website maintenance services in Moradabad. Zentrix Infotech keeps your site secure, fast and up to date with regular care and quick fixes. Get a quote.",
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