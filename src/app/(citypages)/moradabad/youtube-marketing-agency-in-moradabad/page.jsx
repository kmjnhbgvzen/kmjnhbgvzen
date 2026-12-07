import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "YouTube Marketing Agency in Moradabad | Zentrix Infotech",
  description:
    "Grow your brand with a YouTube marketing agency in Moradabad: channel setup, video SEO, Shorts, video ads and reporting. Talk to Zentrix Infotech today.",
  keywords:
    "YouTube marketing agency in Moradabad, YouTube marketing services Moradabad, YouTube channel management Moradabad, YouTube SEO services, YouTube video ads Moradabad, YouTube Shorts marketing, video marketing agency Moradabad, YouTube marketing for small business, YouTube for doctors and clinics, YouTube for exporters, video SEO, YouTube channel setup, digital marketing Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/youtube-marketing-agency-in-moradabad",
  },

  openGraph: {
    title: "YouTube Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Grow your brand with a YouTube marketing agency in Moradabad: channel setup, video SEO, Shorts, video ads and reporting. Talk to Zentrix Infotech today.",
    url: "https://www.zentrixinfotech.com/moradabad/youtube-marketing-agency-in-moradabad",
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
    title: "YouTube Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Grow your brand with a YouTube marketing agency in Moradabad: channel setup, video SEO, Shorts, video ads and reporting. Talk to Zentrix Infotech today.",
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