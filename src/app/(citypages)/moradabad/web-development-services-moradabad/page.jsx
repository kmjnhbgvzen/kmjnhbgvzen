import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development Services Moradabad | Zentrix Infotech",
  description:
    "Explore web development services in Moradabad from Zentrix Infotech: business websites, e-commerce, web apps, UI/UX and support. Get a clear plan and scope.",
  keywords:
    "web development services Moradabad, website development services Moradabad, custom web development services, web application development services, e-commerce website development services, web design and development services, professional web development services Moradabad, business website development Moradabad, responsive web development services, website redesign services Moradabad, website maintenance services Moradabad, UI/UX design services, SEO-friendly web development, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-services-moradabad",
  },

  openGraph: {
    title: "Web Development Services Moradabad | Zentrix Infotech",
    description:
      "Explore web development services in Moradabad from Zentrix Infotech: business websites, e-commerce, web apps, UI/UX and support. Get a clear plan and scope.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-services-moradabad",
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
    title: "Web Development Services Moradabad | Zentrix Infotech",
    description:
      "Explore web development services in Moradabad from Zentrix Infotech: business websites, e-commerce, web apps, UI/UX and support. Get a clear plan and scope.",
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