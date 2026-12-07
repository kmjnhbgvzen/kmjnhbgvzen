import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "How to Start Web Development in Moradabad | Zentrix Infotech",
  description:
    "Learn how to start web development in Moradabad: set goals, plan pages and features, fix a budget and choose a partner. Step-by-step guide by Zentrix Infotech.",
  keywords:
    "how to start web development in Moradabad, how to build a website in Moradabad, steps to start a website project, how to get a website made in Moradabad, starting a web development project, web development for beginners Moradabad, first website for business Moradabad, website planning checklist, how to choose a web development company, domain and hosting for business website, web development process, learn web development Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/how-to-start-web-development-in-moradabad",
  },

  openGraph: {
    title: "How to Start Web Development in Moradabad | Zentrix Infotech",
    description:
      "Learn how to start web development in Moradabad: set goals, plan pages and features, fix a budget and choose a partner. Step-by-step guide by Zentrix Infotech.",
    url: "https://www.zentrixinfotech.com/moradabad/how-to-start-web-development-in-moradabad",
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
    title: "How to Start Web Development in Moradabad | Zentrix Infotech",
    description:
      "Learn how to start web development in Moradabad: set goals, plan pages and features, fix a budget and choose a partner. Step-by-step guide by Zentrix Infotech.",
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