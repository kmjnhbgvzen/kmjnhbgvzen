import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Local SEO Services in Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech offers local SEO services in Moradabad: Google Business Profile, Maps ranking, reviews, local pages and tracking that bring calls and visits.",
  keywords:
    "local SEO services in Moradabad, local SEO Moradabad, Google Business Profile optimization Moradabad, Google Maps SEO Moradabad, local search ranking Moradabad, near me SEO Moradabad, local SEO company Moradabad, local SEO for small business Moradabad, local listing management Moradabad, review management Moradabad, local SEO audit Moradabad, Zentrix Infotech, local pack ranking, map pack, NAP citations, local business visibility",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/local-seo-services-in-moradabad",
  },

  openGraph: {
    title: "Local SEO Services in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech offers local SEO services in Moradabad: Google Business Profile, Maps ranking, reviews, local pages and tracking that bring calls and visits.",
    url: "https://www.zentrixinfotech.com/moradabad/local-seo-services-in-moradabad",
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
    title: "Local SEO Services in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech offers local SEO services in Moradabad: Google Business Profile, Maps ranking, reviews, local pages and tracking that bring calls and visits.",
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