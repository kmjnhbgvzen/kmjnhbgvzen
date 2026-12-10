import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development for Small Business Moradabad | Zentrix",
  description:
    "Web development for small business in Moradabad. Zentrix Infotech builds simple, fast, mobile-ready websites that bring you enquiries. Call for a free quote.",
  keywords:
    "web development for small business Moradabad, small business website Moradabad, website for small business, small business website design, affordable website for small business, website development for startups, business website Moradabad, local business website, responsive website for small business, small business web developer, website with WhatsApp and enquiry form, SEO friendly small business website, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-for-small-business-moradabad",
  },

  openGraph: {
    title: "Web Development for Small Business Moradabad | Zentrix",
    description:
      "Web development for small business in Moradabad. Zentrix Infotech builds simple, fast, mobile-ready websites that bring you enquiries. Call for a free quote.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-for-small-business-moradabad",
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
    title: "Web Development for Small Business Moradabad | Zentrix",
    description:
      "Web development for small business in Moradabad. Zentrix Infotech builds simple, fast, mobile-ready websites that bring you enquiries. Call for a free quote.",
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