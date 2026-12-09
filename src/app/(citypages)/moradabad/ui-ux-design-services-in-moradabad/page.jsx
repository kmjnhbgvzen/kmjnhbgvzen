import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "UI & UX Design Services in Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech offers UI and UX design services in Moradabad for websites, mobile apps and software. Clear, user-friendly designs. Call +91 72488 00839.",
  keywords:
    "UI UX design services in Moradabad, UI UX design company Moradabad, UI UX designer in Moradabad, website UI UX design Moradabad, mobile app UI UX design Moradabad, user interface design services Moradabad, user experience design company Moradabad, UX design agency Moradabad, UI UX design for startups, website redesign Moradabad, app wireframe and prototype design, mobile-first design, usability testing, design for conversions",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/ui-ux-design-services-in-moradabad",
  },

  openGraph: {
    title: "UI & UX Design Services in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech offers UI and UX design services in Moradabad for websites, mobile apps and software. Clear, user-friendly designs. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/ui-ux-design-services-in-moradabad",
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
    title: "UI & UX Design Services in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech offers UI and UX design services in Moradabad for websites, mobile apps and software. Clear, user-friendly designs. Call +91 72488 00839.",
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