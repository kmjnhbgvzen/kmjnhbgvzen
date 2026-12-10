import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development for Startups Moradabad | Zentrix",
  description:
    "Web development for startups in Moradabad. Zentrix Infotech builds MVPs, websites and web apps that help founders launch fast and grow. Get a free quote.",
  keywords:
    "web development for startups Moradabad, startup website development Moradabad, MVP development Moradabad, web app development for startups, startup web developer, website for new business, startup website design, minimum viable product development, startup software development India, build a startup website, web development company for startups, startup landing page, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-for-startups-moradabad",
  },

  openGraph: {
    title: "Web Development for Startups Moradabad | Zentrix",
    description:
      "Web development for startups in Moradabad. Zentrix Infotech builds MVPs, websites and web apps that help founders launch fast and grow. Get a free quote.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-for-startups-moradabad",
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
    title: "Web Development for Startups Moradabad | Zentrix",
    description:
      "Web development for startups in Moradabad. Zentrix Infotech builds MVPs, websites and web apps that help founders launch fast and grow. Get a free quote.",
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