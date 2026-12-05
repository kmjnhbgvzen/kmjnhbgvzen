import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Content Marketing Agency in Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech is a content marketing agency in Moradabad creating website content, blogs, product pages and social posts that attract and convert customers.",
  keywords:
    "content marketing agency in Moradabad, content marketing Moradabad, content writing services Moradabad, SEO content writing Moradabad, website content writing Moradabad, blog writing services Moradabad, product description writing Moradabad, content strategy Moradabad, social media content Moradabad, content marketing for small business Moradabad, content calendar Moradabad, Zentrix Infotech, SEO content, brand storytelling, case study writing, email and WhatsApp content",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/content-marketing-agency-in-moradabad",
  },

  openGraph: {
    title: "Content Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a content marketing agency in Moradabad creating website content, blogs, product pages and social posts that attract and convert customers.",
    url: "https://www.zentrixinfotech.com/moradabad/content-marketing-agency-in-moradabad",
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
    title: "Content Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a content marketing agency in Moradabad creating website content, blogs, product pages and social posts that attract and convert customers.",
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