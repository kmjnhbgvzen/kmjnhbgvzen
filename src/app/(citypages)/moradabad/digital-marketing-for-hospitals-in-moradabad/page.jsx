import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing for Hospitals in Moradabad | Zentrix",
  description:
    "Digital marketing for hospitals in Moradabad by Zentrix Infotech: SEO, Google profiles, ads, content and enquiry tracking. Call +91 72488 00839 today.",
  keywords:
    "digital marketing for hospitals in Moradabad, hospital digital marketing Moradabad, hospital marketing services Moradabad, digital marketing agency for hospitals Moradabad, hospital SEO Moradabad, hospital online marketing Moradabad, nursing home marketing Moradabad, multispecialty hospital marketing Moradabad, Google Business Profile for hospitals, hospital website enquiries, patient enquiry tracking, hospital social media, hospital reputation management, department-wise marketing, hospital marketing budget",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-hospitals-in-moradabad",
  },

  openGraph: {
    title: "Digital Marketing for Hospitals in Moradabad | Zentrix",
    description:
      "Digital marketing for hospitals in Moradabad by Zentrix Infotech: SEO, Google profiles, ads, content and enquiry tracking. Call +91 72488 00839 today.",
    url: "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-hospitals-in-moradabad",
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
    title: "Digital Marketing for Hospitals in Moradabad | Zentrix",
    description:
      "Digital marketing for hospitals in Moradabad by Zentrix Infotech: SEO, Google profiles, ads, content and enquiry tracking. Call +91 72488 00839 today.",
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