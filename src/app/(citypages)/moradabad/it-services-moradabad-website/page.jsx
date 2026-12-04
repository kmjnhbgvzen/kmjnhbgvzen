import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services Moradabad Website | Zentrix Infotech",
  description:
    "Website IT services in Moradabad: design, development, hosting, security, SEO and support. Talk to Zentrix Infotech at +91 72488 00839 for a clear plan.",
  keywords:
    "IT services Moradabad website, website IT services Moradabad, website development services Moradabad, IT company for website Moradabad, website design and maintenance Moradabad, website hosting and security Moradabad, business website IT solutions Moradabad, website support services Moradabad, IT solutions company Moradabad, Zentrix Infotech Moradabad, website redesign Moradabad, website SEO Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-moradabad-website",
  },

  openGraph: {
    title: "IT Services Moradabad Website | Zentrix Infotech",
    description:
      "Website IT services in Moradabad: design, development, hosting, security, SEO and support. Talk to Zentrix Infotech at +91 72488 00839 for a clear plan.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-moradabad-website",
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
    title: "IT Services Moradabad Website | Zentrix Infotech",
    description:
      "Website IT services in Moradabad: design, development, hosting, security, SEO and support. Talk to Zentrix Infotech at +91 72488 00839 for a clear plan.",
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