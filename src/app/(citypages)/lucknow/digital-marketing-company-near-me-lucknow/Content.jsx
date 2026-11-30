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
      name: "Is Zentrix Infotech located in Lucknow?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Our offices are in Moradabad and Ghaziabad. We serve Lucknow businesses.",
      },
    },
    {
      "@type": "Question",
      name: "How will we communicate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Through phone, WhatsApp, email and online meetings.",
      },
    },
    {
      "@type": "Question",
      name: "Can you help my business appear on Google Maps?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We can help optimise your Google Business Profile. Rankings are not guaranteed.",
      },
    },
    {
      "@type": "Question",
      name: "How long does local SEO take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often a few months, depending on competition and your starting point.",
      },
    },
    {
      "@type": "Question",
      name: "Can I target only my locality with ads?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Ads can be targeted by location, though targeting is not perfectly exact.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It helps greatly. A Google Business Profile is a useful start.",
      },
    },
    {
      "@type": "Question",
      name: "Is digital marketing suitable for a small shop?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Begin with your listing and a modest, focused plan.",
      },
    },
    {
      "@type": "Question",
      name: "How much does it cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on scope. Ask for ad budget and service fee separately.",
      },
    },
  ],
};

const officeNeeds = [
  "Want frequent face-to-face meetings",
  "Need regular on-site photography or video shoots",
  "Run events that require someone present",
  "Prefer to sign and review everything in person",
];

const partnershipPoints = [
  "A named contact person",
  "Preferred channels and response times",
  "A fixed review meeting, such as once a month",
  "Who supplies photos, offers and approvals",
  "Shared access to advertising accounts and reports",
];

const localServices = [
  {
    title: "Google Business Profile",
    description:
      "Your profile is often what a customer sees before your website. We help with profile optimisation, categories, services, business hours, photos, posts and review management.",
    extra:
      "The details must be true. List your real address or service area, use your actual business name and keep timings current, especially during festivals and holidays. Adding extra keywords to your business name or creating listings for places where you do not operate can lead to suspension.",
  },
  {
    title: "Local SEO",
    description:
      "Local search engine optimisation helps your website appear for searches connected to your area. Our SEO work includes keyword optimisation, technical SEO, content strategy and local SEO.",
    extra:
      "For a Lucknow business, that may mean a clear page for each main service, your address and phone number written the same way everywhere, useful content about real customer questions, and a website that works smoothly on mobile phones. We also support local citations, which are mentions of your business details on directories and other websites.",
  },
  {
    title: "Google Ads with Location Targeting",
    description:
      "When you need visibility sooner, Google Ads lets you show advertisements to people in chosen locations searching for relevant terms. We handle keyword research, ad copy, bid management and conversion tracking across Search, Display, Shopping and YouTube campaigns.",
    extra:
      "A clinic may target a few kilometres around its premises. A furniture showroom may cover the whole city. An online chikankari store may target all of India. The radius should follow how far your customers will travel or how far you deliver.",
  },
  {
    title: "Meta Ads on Facebook and Instagram",
    description:
      "Meta Ads help you reach people by location and audience settings. We provide targeting, creative design, A/B testing and retargeting. This is useful for new openings, seasonal sales, food, fashion, coaching and events.",
  },
  {
    title: "LinkedIn Advertising",
    description:
      "If you sell to companies rather than households, we can run sponsored content, message ads and lead generation forms aimed at relevant businesses and job roles.",
  },
  {
    title: "Tracking and Reporting",
    description:
      "We offer performance tracking, ROI analysis, dashboards and monthly reports. You should be able to see which activity is bringing calls, forms or sales, and which is only using budget.",
  },
];

const localMarketingIdeas = [
  {
    businessType: "Shops in Hazratganj or Aminabad",
    idea:
      "Keep the map listing complete, add storefront photos so visitors can recognise you, and update festival timings.",
  },
  {
    businessType: "Clinics and diagnostic centres in Indira Nagar or Aliganj",
    idea:
      "Describe services accurately, make appointment booking easy and reply to reviews without revealing patient details.",
  },
  {
    businessType: "Coaching institutes",
    idea:
      "Plan campaigns before admission season and follow up on enquiries quickly.",
  },
  {
    businessType: "Restaurants and cafes in Gomti Nagar",
    idea:
      "Show current menus, real food photos and clear directions.",
  },
  {
    businessType: "Real estate projects along growing corridors",
    idea:
      "Target carefully, state facts correctly and include the required registration details in advertisements.",
  },
  {
    businessType: "Manufacturers in Chinhat and nearby industrial areas",
    idea:
      "Create detailed product pages and make it simple to request a quotation.",
  },
  {
    businessType: "Home service providers",
    idea:
      "List the areas you actually serve and make the call button easy to find.",
  },
];

const visibilityChecklist = [
  "Search your business name on Google. Are the address, phone number and hours correct?",
  "Search your main service with your locality name. Who appears, and what do their listings show?",
  "Open your website on a phone. Can a visitor call or message you in one tap?",
  "Look at your photos. Are they recent and genuine?",
  "Read your latest reviews. Have you replied politely?",
  "Check your social pages. Do they show the same contact details?",
  "Ask new customers how they found you and write it down.",
];

const gettingStarted = [
  {
    title: "Share your details",
    description:
      "Tell us what you sell, where your customers are and what you want more of.",
  },
  {
    title: "Review your presence",
    description:
      "We look at your website, Google listing, social pages and past advertising.",
  },
  {
    title: "Agree on a plan",
    description:
      "Together we choose channels, locations, budget and measures of success.",
  },
  {
    title: "Set up and launch",
    description:
      "We arrange tracking, then start the agreed work.",
  },
  {
    title: "Review and improve",
    description:
      "We study the results and decide what to continue, change or stop.",
  },
];

const faqs = [
  {
    question: "Is Zentrix Infotech located in Lucknow?",
    answer:
      "No. Our offices are in Moradabad and Ghaziabad. We serve Lucknow businesses.",
  },
  {
    question: "How will we communicate?",
    answer:
      "Through phone, WhatsApp, email and online meetings.",
  },
  {
    question: "Can you help my business appear on Google Maps?",
    answer:
      "We can help optimise your Google Business Profile. Rankings are not guaranteed.",
  },
  {
    question: "How long does local SEO take?",
    answer:
      "Often a few months, depending on competition and your starting point.",
  },
  {
    question: "Can I target only my locality with ads?",
    answer:
      "Yes. Ads can be targeted by location, though targeting is not perfectly exact.",
  },
  {
    question: "Do I need a website?",
    answer:
      "It helps greatly. A Google Business Profile is a useful start.",
  },
  {
    question: "Is digital marketing suitable for a small shop?",
    answer:
      "Yes. Begin with your listing and a modest, focused plan.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on scope. Ask for ad budget and service fee separately.",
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
              Digital Marketing Company Near Me in Lucknow: What to Look For
            </h2>

            <p>
              When you type &ldquo;digital marketing company near me&rdquo; into
              your phone, you are usually looking for more than a short
              distance. You want someone who understands your market, answers
              when you call, explains things clearly and helps nearby customers
              find you.
            </p>

            <p>
              Zentrix Infotech provides digital marketing for businesses in
              Lucknow. To be clear from the start, our offices are in Moradabad
              and Ghaziabad, not in Lucknow. We work with Lucknow clients
              through calls, WhatsApp, email and online meetings. This guide
              explains when a nearby office matters, when it does not, and how
              we can help your business become the one that customers near you
              discover.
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
              What Does &ldquo;Near Me&rdquo; Really Mean?
            </h3>

            <p>
              Search engines use location to show results that are likely to be
              useful to the person searching. Google says its local results are
              based mainly on three things: relevance, distance and prominence.
              In simple words, how well a business matches the search, how far
              it is, and how well known it is.
            </p>

            <p>
              This matters in two ways. First, it shapes which agencies you see.
              Second, and more importantly, it shapes whether your own customers
              see you. Someone standing in Aliganj and searching for a dentist,
              a tiffin service or a mobile repair shop may choose from the first
              few options on the map.
            </p>

            <p>
              So the real question is not only &ldquo;Which marketing company is
              near me?&rdquo; It is also &ldquo;Can this company help customers
              near me find my business?&rdquo;
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Do You Need an Agency with an Office Next Door?
            </h3>

            <p>
              Much digital marketing work happens online. Keyword research,
              advertising campaigns, website changes, listing updates and
              reporting do not require daily visits. What matters is how well
              the team communicates and how quickly it responds.
            </p>

            <p>A local office can be helpful if you:</p>

            <ul className="ml-4 list-disc space-y-2">
              {officeNeeds.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If those are essential, choose a firm that can meet that need, and
              ask us directly what visits are possible before you decide. If
              your main aim is more calls, enquiries and orders, a
              well-organised remote partnership can work well.
            </p>

            <p>Whichever you choose, agree on these points:</p>

            <ul className="ml-4 list-disc space-y-2">
              {partnershipPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How We Help Customers Near You Find Your Business
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {localServices.map((service) => (
                <li key={service.title}>
                  <strong>{service.title}:</strong> {service.description}
                  {service.extra ? <p className="mt-2">{service.extra}</p> : null}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Local Marketing Ideas by Area and Business Type
            </h3>

            <p>
              Lucknow’s neighbourhoods and markets do not all behave the same
              way. Use these as ideas to test, not as fixed rules.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {localMarketingIdeas.map((item) => (
                <li key={item.businessType}>
                  <strong>{item.businessType}:</strong> {item.idea}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              A Simple Local Visibility Checklist
            </h3>

            <p>You can check many basics yourself today.</p>

            <ul className="ml-4 list-disc space-y-2">
              {visibilityChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If several answers are disappointing, begin by fixing these before
              increasing your advertising budget.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Consider Zentrix Infotech?
            </h3>

            <p>
              Zentrix Infotech offers digital marketing along with web
              development, UI/UX design, mobile apps, software development and
              cloud solutions. This helps when your marketing problem is partly
              a website problem. A good advertisement cannot make up for a slow
              page, a broken form or a missing phone number.
            </p>

            <p>
              With one team, you can plan the campaign, the landing page and the
              enquiry process together. If you do not yet have a website, we can
              discuss building one that is ready for search and advertising.
            </p>

            <p>
              We believe you should understand what you are paying for. Ask us
              for the scope of work, the management fee, the suggested
              advertising budget, the reporting schedule and the ownership terms
              in writing.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How to Get Started
            </h3>

            <ol className="ml-4 list-decimal space-y-2">
              {gettingStarted.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}.</strong> {step.description}
                </li>
              ))}
            </ol>

            <p>
              Paid campaigns can bring visitors fairly quickly, while local SEO
              usually takes more time. Distance, competition and many other
              factors affect search results, so no company can honestly promise
              that you will appear first for every &ldquo;near me&rdquo; search.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Will It Cost?
            </h3>

            <p>
              The cost depends on your goals, competition, number of locations,
              platforms and content needs. A single neighbourhood business may
              need a much smaller plan than a brand with several branches.
            </p>

            <p>
              Ask every company to separate the money paid to advertising
              platforms from its own service fee. Compare what is actually
              included, not just the total.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Talk to Us About Your Lucknow Business
            </h3>

            <p>
              Being found nearby starts with accurate information, a useful
              website and steady, measured effort. Whether your business is in
              Alambagh, Chowk, Gomti Nagar or elsewhere in Lucknow, we can
              discuss what would help your customers reach you.
            </p>

            <p>
              Contact Zentrix Infotech. Call{" "}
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
              , or visit our{" "}
              <Link
                href="/contact-us"
                className="text-blue-600 hover:underline"
              >
                contact page
              </Link>
              .
            </p>

            <p>
              <Link
                href="/contact-us"
                className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Get a Free Digital Marketing Consultation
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
                    href="/services/digital-marketing"
                    className="text-blue-600 hover:underline"
                  >
                    Digital Marketing Services
                  </Link>
                </li>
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
                    href="/services/ui-ux-designing"
                    className="text-blue-600 hover:underline"
                  >
                    UI/UX Design Services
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
              currentSlug="/digital-marketing-company-near-me-in-lucknow"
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