import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Graphic Design Services in Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech offers graphic design services in Moradabad: logos, branding, social media creatives, catalogues and ads that help your business stand out.",
  keywords:
    "graphic design services in Moradabad, graphic design Moradabad, logo design Moradabad, branding services Moradabad, social media post design Moradabad, catalogue design Moradabad, brochure design Moradabad, graphic designer Moradabad, creative design agency Moradabad, ad creative design Moradabad, brand identity design Moradabad, Zentrix Infotech, brand guidelines, visual identity, marketing creatives, UI/UX design",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/graphic-design-services-in-moradabad",
  },

  openGraph: {
    title: "Graphic Design Services in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech offers graphic design services in Moradabad: logos, branding, social media creatives, catalogues and ads that help your business stand out.",
    url: "https://www.zentrixinfotech.com/moradabad/graphic-design-services-in-moradabad",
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
    title: "Graphic Design Services in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech offers graphic design services in Moradabad: logos, branding, social media creatives, catalogues and ads that help your business stand out.",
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