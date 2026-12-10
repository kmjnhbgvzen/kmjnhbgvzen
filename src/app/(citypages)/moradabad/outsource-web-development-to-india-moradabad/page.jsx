import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Outsource Web Development to India | Zentrix, Moradabad",
  description:
    "Outsource web development to India with Zentrix Infotech, Moradabad. Skilled team, clear process, transparent communication and quality websites. Get a quote.",
  keywords:
    "outsource web development to India, outsource web development India Moradabad, web development outsourcing company India, outsource website development, offshore web development India, hire web development team India, web development outsourcing Moradabad, outsourcing web development services, dedicated web developers India, affordable web development outsourcing, website development outsourcing for startups, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/outsource-web-development-to-india-moradabad",
  },

  openGraph: {
    title: "Outsource Web Development to India | Zentrix, Moradabad",
    description:
      "Outsource web development to India with Zentrix Infotech, Moradabad. Skilled team, clear process, transparent communication and quality websites. Get a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/outsource-web-development-to-india-moradabad",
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
    title: "Outsource Web Development to India | Zentrix, Moradabad",
    description:
      "Outsource web development to India with Zentrix Infotech, Moradabad. Skilled team, clear process, transparent communication and quality websites. Get a quote.",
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