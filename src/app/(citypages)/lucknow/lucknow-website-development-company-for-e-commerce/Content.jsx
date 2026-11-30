import Link from "next/link";
import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does an e-commerce website cost in Lucknow?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on products, design, features and integrations. Share your requirements for a quotation.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to build an online store?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A simple store usually takes less time than a custom marketplace. Confirm the timeline before work starts.",
      },
    },
    {
      "@type": "Question",
      name: "Will my website work on mobile phones?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We build responsive websites for phones, tablets and desktops.",
      },
    },
    {
      "@type": "Question",
      name: "Can customers pay through UPI and cards?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A suitable payment gateway can accept UPI, cards and net banking.",
      },
    },
    {
      "@type": "Question",
      name: "Can I add and edit products myself?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. An admin panel lets you manage products, prices, stock and orders.",
      },
    },
    {
      "@type": "Question",
      name: "Do you develop multi-vendor marketplaces?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our portfolio includes marketplace projects.",
      },
    },
    {
      "@type": "Question",
      name: "Is SEO included in e-commerce development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build with SEO basics in mind. Ongoing promotion can be discussed separately.",
      },
    },
    {
      "@type": "Question",
      name: "Do you have an office in Lucknow?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our offices are in Moradabad and Ghaziabad. We serve Lucknow businesses.",
      },
    },
  ],
};

const ecommerceBenefits = [
  {
    title: "Reach buyers beyond your neighbourhood",
    description:
      "Sell across India, and to overseas customers if your business is ready for exports.",
  },
  {
    title: "Take orders around the clock",
    description:
      "Your catalogue stays open even when your shutter is down.",
  },
  {
    title: "Build your own brand",
    description:
      "Marketplaces are useful, but on your own website you control the design, pricing, offers and customer experience.",
  },
  {
    title: "Understand your customers",
    description:
      "See which products people view, what they add to the cart and where they drop off.",
  },
  {
    title: "Reduce manual work",
    description:
      "Organise orders, stock and customer details in one place instead of scattered chats and notebooks.",
  },
];

const ecommerceServices = [
  {
    title: "Custom Online Store Design",
    description:
      "Your website is your digital showroom. We design layouts that reflect your brand and make products easy to find. A saree label needs large, detailed images. A hardware wholesaler needs search, filters and bulk quantity options. The design should follow how your customers shop.",
  },
  {
    title: "Mobile-Friendly Development",
    description:
      "Many shoppers will first visit your store on a smartphone. We build responsive websites that adjust to phones, tablets and desktops, with readable text, tappable buttons and a short path to checkout.",
  },
  {
    title: "Product Catalogue and Inventory Management",
    description:
      "An admin panel lets you add products, update prices, upload images, manage categories and track stock. Variants such as size, colour, fabric or weight can be set up so customers choose correctly.",
  },
  {
    title: "Payment Gateway Integration",
    description:
      "Customers expect choice at checkout. Your store can be connected with a suitable payment gateway to accept UPI, debit and credit cards, net banking and wallets. Cash on delivery can also be offered where it suits your business.",
  },
  {
    title: "Shipping and Order Management",
    description:
      "Order confirmation, status updates, delivery charges and pin code checks help customers know what to expect. Courier or logistics partners can be integrated based on your delivery area and order volume.",
  },
  {
    title: "Marketplace and Multi-Vendor Development",
    description:
      "If you want several sellers on one platform, you need vendor registration, product approval, commission settings and separate seller dashboards. These are best planned from the first day, because adding them later can mean major rework.",
  },
  {
    title: "E-Commerce Mobile Apps",
    description:
      "Once repeat orders grow, a mobile app can make shopping even more convenient. Our mobile app development service can extend your online store to your customers’ home screens.",
  },
];

const storeFeatures = [
  "Smart search and filters so shoppers find products by category, price, size or colour.",
  "Clear product pages with real photos, accurate descriptions, size guides and delivery details.",
  "A simple cart and checkout with as few steps as possible and an option to buy as a guest.",
  "Secure browsing with an SSL certificate, safe login and trusted payment partners.",
  "Customer accounts for order history, saved addresses and wishlists.",
  "Reviews and ratings from genuine buyers to build confidence.",
  "Offers and coupons for festive sales such as Eid, Diwali and the wedding season.",
  "WhatsApp support so customers can ask a quick question before ordering.",
  "Invoices and tax settings configured with guidance from your accountant.",
  "Policy pages covering shipping, returns, refunds, privacy and terms.",
];

const portfolioItems = [
  {
    title: "The Buyzaar Mart",
    description:
      "A multi-category marketplace with delivery management and franchise operations.",
  },
  {
    title: "HerbsFox",
    description:
      "A marketplace for organic herbs, spices, seeds and wellness products.",
  },
];

const buildProcess = [
  {
    title: "Understanding your business",
    description:
      "We discuss your products, target buyers, budget, delivery area and goals.",
  },
  {
    title: "Planning the structure",
    description:
      "We map categories, pages, features, payment options and shipping rules, so the scope is clear before work begins.",
  },
  {
    title: "UI/UX design",
    description:
      "You review the look and flow of key screens and suggest changes before development.",
  },
  {
    title: "Development and integration",
    description:
      "We build the storefront and admin panel, then connect payments, shipping and other tools.",
  },
  {
    title: "Testing",
    description:
      "We check the store on different devices and browsers, place test orders and verify payments and notifications.",
  },
  {
    title: "Launch",
    description:
      "The website goes live, and your team learns how to manage products and orders.",
  },
  {
    title: "Support and improvement",
    description:
      "We help with fixes, updates and new features as your needs change.",
  },
];

const costFactors = [
  "The number of products and categories",
  "Custom design or a ready-made layout",
  "Single-seller store or multi-vendor marketplace",
  "Payment, courier, accounting or software integrations",
  "Need for a mobile app",
  "Content, product photography and data entry",
  "Hosting, domain and ongoing maintenance",
];

const companyQuestions = [
  "Can you show online stores or marketplaces you have built?",
  "Who will own the domain, source code and customer data?",
  "Will I be able to update products myself?",
  "Is basic SEO included?",
  "What support is provided after launch, and what does it cost?",
  "What are the delivery milestones and payment terms?",
];

const faqs = [
  {
    question: "How much does an e-commerce website cost in Lucknow?",
    answer:
      "It depends on products, design, features and integrations. Share your requirements for a quotation.",
  },
  {
    question: "How long does it take to build an online store?",
    answer:
      "A simple store usually takes less time than a custom marketplace. Confirm the timeline before work starts.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Yes. We build responsive websites for phones, tablets and desktops.",
  },
  {
    question: "Can customers pay through UPI and cards?",
    answer:
      "Yes. A suitable payment gateway can accept UPI, cards and net banking.",
  },
  {
    question: "Can I add and edit products myself?",
    answer:
      "Yes. An admin panel lets you manage products, prices, stock and orders.",
  },
  {
    question: "Do you develop multi-vendor marketplaces?",
    answer:
      "Yes. Our portfolio includes marketplace projects.",
  },
  {
    question: "Is SEO included in e-commerce development?",
    answer:
      "We build with SEO basics in mind. Ongoing promotion can be discussed separately.",
  },
  {
    question: "Do you have an office in Lucknow?",
    answer:
      "Our offices are in Moradabad and Ghaziabad. We serve Lucknow businesses.",
  },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Lucknow Website Development Company for E-Commerce: Build an
              Online Store That Sells
            </h2>

            <p>
              Lucknow has always been a city of trade. From the chikankari
              lanes of Chowk to the busy markets of Aminabad and the modern
              showrooms of Gomti Nagar, local businesses know how to win
              customers. Today, many of those customers search, compare and buy
              on their phones. If your products are not available online, you
              may be losing sales to a competitor who is.
            </p>

            <p>
              If you are looking for a Lucknow website development company for
              e-commerce, Zentrix Info Tech can help you turn your shop, brand
              or manufacturing unit into a professional online business. We
              design and develop websites that are fast, easy to use and ready
              to grow with you. Our team serves businesses in Lucknow and
              across Uttar Pradesh, with offices in Moradabad and Ghaziabad.
            </p>

            <p>
              <strong>Call:</strong>{" "}
              <a
                href="tel:+917248800839"
                className="text-blue-600 hover:underline"
              >
                +91 72488 00839
              </a>{" "}
              | <strong>WhatsApp:</strong>{" "}
              <a
                href="https://wa.me/916397036898"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                +91 63970 36898
              </a>{" "}
              | <strong>Email:</strong>{" "}
              <a
                href="mailto:info@zentrixinfotech.com"
                className="text-blue-600 hover:underline"
              >
                info@zentrixinfotech.com
              </a>
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Lucknow Businesses Need an E-Commerce Website
            </h3>

            <p>
              A physical store depends on location and opening hours. An
              e-commerce website has neither limit. A customer in Mumbai can
              order a hand-embroidered kurta at midnight, and a family in
              Indira Nagar can reorder groceries without stepping out.
            </p>

            <p>An online store helps you:</p>

            <ul className="ml-4 list-disc space-y-2">
              {ecommerceBenefits.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.description}
                </li>
              ))}
            </ul>

            <p>
              This matters for Lucknow’s chikankari and zardozi sellers,
              garment retailers, sweet and food brands, furniture makers,
              jewellers, herbal product companies, coaching material sellers
              and wholesalers. Each has a different buying journey, so each
              needs a store planned around it.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Choose Zentrix Info Tech
            </h3>

            <p>
              Zentrix Info Tech is an IT company offering web development,
              UI/UX design, mobile apps, software development, digital
              marketing and cloud solutions. For an online store, that means
              design, development and promotion can be planned together instead
              of being split between several vendors.
            </p>

            <p>Our portfolio includes online marketplaces such as:</p>

            <ul className="ml-4 list-disc space-y-2">
              {portfolioItems.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.description}
                </li>
              ))}
            </ul>

            <p>
              We work with modern technologies, including React, Next.js,
              Node.js, MongoDB, PostgreSQL, Firebase and Tailwind CSS. You do
              not need to understand these tools. What matters is what they
              make possible: quick page loading, smooth browsing and a store
              that can be extended as your business grows.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our E-Commerce Website Development Services
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {ecommerceServices.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.description}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Features Every Successful Online Store Should Have
            </h3>

            <p>
              Good e-commerce website design in Lucknow is not only about
              attractive banners. These features directly affect whether a
              visitor becomes a buyer:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {storeFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              SEO-Friendly E-Commerce Development
            </h3>

            <p>
              A beautiful store is of little use if nobody finds it. Search
              engine optimisation should be part of development, not an
              afterthought.
            </p>

            <p>
              An SEO-friendly build includes clean URLs, a logical category
              structure, unique page titles and meta descriptions, image alt
              text, an XML sitemap, product structured data and fast loading
              pages. It also leaves room for a blog, where you can answer buyer
              questions such as how to care for chikankari fabric or how to
              choose the right furniture wood.
            </p>

            <p>
              After launch, our digital marketing service can support your
              growth through search optimisation, social media and online
              campaigns. No honest company can guarantee a top ranking on
              Google, but a sound technical base and useful content give your
              store a fair chance to be discovered.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our E-Commerce Development Process
            </h3>

            <ol className="ml-4 list-decimal space-y-2">
              {buildProcess.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}:</strong> {step.description}
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Affects E-Commerce Website Cost in Lucknow?
            </h3>

            <p>There is no single price for every online store. The cost mainly depends on:</p>

            <ul className="ml-4 list-disc space-y-2">
              {costFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>

            <p>
              Start with the features you need to sell and add advanced options
              as orders increase. Ask for a written quotation that separates
              one-time development charges from recurring costs such as
              hosting, gateway fees and maintenance.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How to Choose the Right E-Commerce Development Company
            </h3>

            <p>
              Before you hire any e-commerce website development company in
              Lucknow, ask these questions:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {companyQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>

            <p>
              Clear written answers protect both sides and prevent surprises
              later.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Start Your Online Store with Zentrix Info Tech
            </h3>

            <p>
              Whether you are a boutique owner in Hazratganj, a manufacturer in
              Chinhat or a new founder with a product idea, the right website
              can open a new sales channel for you. Zentrix Info Tech brings
              design, development and digital marketing together to help you
              sell online with confidence.
            </p>

            <p>
              Get in touch today. Call{" "}
              <a
                href="tel:+917248800839"
                className="text-blue-600 hover:underline"
              >
                +91 72488 00839
              </a>{" "}
              or{" "}
              <a
                href="tel:+916397036898"
                className="text-blue-600 hover:underline"
              >
                +91 63970 36898
              </a>
              , email{" "}
              <a
                href="mailto:info@zentrixinfotech.com"
                className="text-blue-600 hover:underline"
              >
                info@zentrixinfotech.com
              </a>
              , or visit{" "}
              <a
                href="https://www.zentrixinfotech.com/contact-us"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                zentrixinfotech.com/contact-us
              </a>{" "}
              to request your free consultation.
            </p>

            <p>
              <Link
                href="/contact-us"
                className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Start Your Online Store
              </Link>
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Frequently Asked Questions
            </h3>

            <div className="mt-6 space-y-6">
              {faqs.map((faq, index) => (
                <div key={faq.question}>
                  <h4 className="mb-3 font-semibold text-gray-900">
                    {index + 1}. {faq.question}
                  </h4>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>

            <p>
              <span role="img" aria-label="phone">
                📞
              </span>{" "}
              <strong>Call:</strong>{" "}
              <a
                href="tel:+917248800839"
                className="text-blue-600 hover:underline"
              >
                +91 72488 00839
              </a>
              <br />
              <span role="img" aria-label="email">
                📧
              </span>{" "}
              <strong>Email:</strong>{" "}
              <a
                href="mailto:info@zentrixinfotech.com"
                className="text-blue-600 hover:underline"
              >
                info@zentrixinfotech.com
              </a>
              <br />
              <span role="img" aria-label="website">
                🌐
              </span>{" "}
              <strong>Website:</strong>{" "}
              <a
                href="https://www.zentrixinfotech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                www.zentrixinfotech.com
              </a>
            </p>

            <div className="mt-8 rounded-lg border border-gray-200 bg-gray-50 p-4">
              <h3 className="mb-3 text-lg font-semibold text-gray-900 sm:text-xl">
                Related Services
              </h3>

              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <Link
                    href="/services/web-development"
                    className="text-blue-600 hover:underline"
                  >
                    Web Development Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/software-development"
                    className="text-blue-600 hover:underline"
                  >
                    Software Development Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/mobile-development"
                    className="text-blue-600 hover:underline"
                  >
                    Mobile App Development Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ui-ux-designing"
                    className="text-blue-600 hover:underline"
                  >
                    UI/UX Design Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/cloud-solutions"
                    className="text-blue-600 hover:underline"
                  >
                    Cloud Solutions Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/digital-marketing"
                    className="text-blue-600 hover:underline"
                  >
                    Digital Marketing Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="text-blue-600 hover:underline"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <CityInternalLinks
              city="lucknow"
              currentSlug="/lucknow-website-development-company"
            />
          </div>
        </div>

        <div className="order-2 w-full p-4 sm:p-8 lg:order-2 lg:w-[480px] xl:w-[500px] lg:sticky lg:top-32 lg:self-start">
          <div className="lg:max-h-[calc(100vh-8.5rem)] lg:overflow-y-auto">
            <LandingEnquiry />
          </div>
        </div>
      </div>

      <div className="mt-12">
        <RecentBlog />
      </div>
    </div>
  );
};

export default Content;