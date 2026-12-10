import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development for Healthcare Moradabad | Zentrix",
  description:
    "Web development for healthcare in Moradabad. Zentrix Infotech builds secure, easy-to-use websites for hospitals, clinics and doctors. Get a free quote.",
  keywords:
    "web development for healthcare Moradabad, healthcare website development Moradabad, hospital website design Moradabad, clinic website development, doctor website design, medical website development, website with appointment booking, hospital web development company, healthcare web design India, diagnostic lab website, dental clinic website, patient friendly website, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-for-healthcare-moradabad",
  },

  openGraph: {
    title: "Web Development for Healthcare Moradabad | Zentrix",
    description:
      "Web development for healthcare in Moradabad. Zentrix Infotech builds secure, easy-to-use websites for hospitals, clinics and doctors. Get a free quote.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-for-healthcare-moradabad",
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
    title: "Web Development for Healthcare Moradabad | Zentrix",
    description:
      "Web development for healthcare in Moradabad. Zentrix Infotech builds secure, easy-to-use websites for hospitals, clinics and doctors. Get a free quote.",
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