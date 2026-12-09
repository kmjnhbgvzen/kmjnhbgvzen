import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing for Manufacturers in Moradabad | Zentrix",
  description:
    "Digital marketing for manufacturers in Moradabad by Zentrix Infotech: catalogue websites, SEO, LinkedIn, ads and RFQ tracking. Call +91 72488 00839.",
  keywords:
    "digital marketing for manufacturers in Moradabad, manufacturer digital marketing Moradabad, B2B marketing Moradabad, industrial marketing services Moradabad, export marketing Moradabad, brass and handicraft manufacturer marketing Moradabad, manufacturer website design Moradabad, B2B lead generation Moradabad, product catalogue website, RFQ form, B2B SEO, LinkedIn marketing for manufacturers, Google Ads for B2B, buyer enquiry tracking, export buyer marketing",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-manufacturers-in-moradabad",
  },

  openGraph: {
    title: "Digital Marketing for Manufacturers in Moradabad | Zentrix",
    description:
      "Digital marketing for manufacturers in Moradabad by Zentrix Infotech: catalogue websites, SEO, LinkedIn, ads and RFQ tracking. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-manufacturers-in-moradabad",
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
    title: "Digital Marketing for Manufacturers in Moradabad | Zentrix",
    description:
      "Digital marketing for manufacturers in Moradabad by Zentrix Infotech: catalogue websites, SEO, LinkedIn, ads and RFQ tracking. Call +91 72488 00839.",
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