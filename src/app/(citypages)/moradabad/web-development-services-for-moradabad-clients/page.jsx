import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development Services for Moradabad Clients | Zentrix",
  description:
    "Web development services for Moradabad clients by Zentrix Infotech: business websites, e-commerce, web apps, clear process and support. Call +91 72488 00839.",
  keywords:
    "web development services for Moradabad clients, web development services Moradabad, website development for Moradabad businesses, custom website development Moradabad, web application development Moradabad, e-commerce website development Moradabad, business website Moradabad, website developers for local clients Moradabad, website project process, website content checklist, website redesign, website maintenance, mobile-friendly website, website for small business, website for exporters",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-services-for-moradabad-clients",
  },

  openGraph: {
    title: "Web Development Services for Moradabad Clients | Zentrix",
    description:
      "Web development services for Moradabad clients by Zentrix Infotech: business websites, e-commerce, web apps, clear process and support. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-services-for-moradabad-clients",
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
    title: "Web Development Services for Moradabad Clients | Zentrix",
    description:
      "Web development services for Moradabad clients by Zentrix Infotech: business websites, e-commerce, web apps, clear process and support. Call +91 72488 00839.",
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