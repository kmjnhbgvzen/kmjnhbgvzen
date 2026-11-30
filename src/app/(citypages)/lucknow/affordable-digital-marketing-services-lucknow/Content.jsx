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
      name: "How much do your digital marketing services cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your goals and the services chosen. Contact us for a quotation.",
      },
    },
    {
      "@type": "Question",
      name: "Can a small business afford digital marketing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often, yes. Start with the basics and a focused plan.",
      },
    },
    {
      "@type": "Question",
      name: "Which service should I choose first?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most local businesses, start with a Google Business Profile.",
      },
    },
    {
      "@type": "Question",
      name: "Is the advertising budget separate from your fee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ask for both as separate amounts in your written quotation.",
      },
    },
    {
      "@type": "Question",
      name: "How soon will I see results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ads can bring traffic quickly. SEO usually takes months.",
      },
    },
    {
      "@type": "Question",
      name: "Do you guarantee leads or sales?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Results depend on many factors.",
      },
    },
    {
      "@type": "Question",
      name: "Can I increase my budget later?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Expand once tracking shows what works.",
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

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Affordable Digital Marketing Services",
  serviceType: "Digital Marketing",
  description:
    "SEO, local SEO, Google Ads, Meta Ads, LinkedIn advertising, Google Business Profile management, analytics and performance reporting for businesses in Lucknow.",
  provider: {
    "@type": "Organization",
    name: "Zentrix Infotech",
    url: "https://www.zentrixinfotech.com",
    telephone: "+91 72488 00839",
    email: "info@zentrixinfotech.com",
  },
  areaServed: {
    "@type": "City",
    name: "Lucknow",
  },
  url:
    "https://www.zentrixinfotech.com/lucknow/affordable-digital-marketing-services-in-lucknow",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.zentrixinfotech.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://www.zentrixinfotech.com/services",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Digital Marketing",
      item: "https://www.zentrixinfotech.com/services/digital-marketing",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Affordable Digital Marketing Services in Lucknow",
      item:
        "https://www.zentrixinfotech.com/lucknow/affordable-digital-marketing-services-in-lucknow",
    },
  ],
};

const affordableServicePoints = [
  "A clear scope of work in writing",
  "A goal you understand, such as calls, enquiries or online orders",
  "Genuine content and honest advertising",
  "Tracking, so you can see what happened",
  "Ownership of your website, accounts and data",
  "The freedom to start small and expand later",
];

const costTable = [
  {
    cost: "Advertising budget",
    paysFor: "Money paid to Google, Meta or LinkedIn",
    questions: "Is it separate from your fee? Who pays the platform?",
  },
  {
    cost: "Management fee",
    paysFor: "Planning, running and improving campaigns",
    questions: "Which tasks are included each month?",
  },
  {
    cost: "Content and design",
    paysFor: "Writing, graphics, photos and video",
    questions: "How many items, and how many revisions?",
  },
  {
    cost: "Website work",
    paysFor: "Landing pages, forms and technical fixes",
    questions: "Is it a one-time charge or recurring?",
  },
  {
    cost: "Tools and hosting",
    paysFor: "Software, domain and hosting where needed",
    questions: "Who owns the account?",
  },
];

const valueServices = [
  {
    title: "Google Business Profile",
    description:
      "If customers visit you or you serve a local area, start here. Creating a profile on Google is free. The work lies in setting it up properly and keeping it current. We help with profile optimisation, local citations, regular posts and review management.",
  },
  {
    title: "Local SEO",
    description:
      "Local SEO helps people nearby find your business when they search for your product or service. It can include clear service pages, consistent contact details, mobile-friendly improvements and useful local content. It takes time, but good pages can continue to attract visitors without a charge for each click.",
  },
  {
    title: "Search Engine Optimisation",
    description:
      "Our wider SEO work covers keyword optimisation, technical SEO and content strategy. On a limited budget, focus first on your most profitable services and the searches that show a real intention to buy, instead of chasing very broad words.",
  },
  {
    title: "Targeted Google Ads",
    description:
      "Search advertising can bring visibility sooner than SEO. To control cost, begin with a few relevant keywords, a limited area, suitable hours and a list of search terms to exclude. We manage keyword research, ad copy, bid management and conversion tracking.",
  },
  {
    title: "Focused Meta Ads",
    description:
      "Facebook and Instagram can work well for visual products, offers and events. Start with one clear message and a small number of audiences. We provide targeting, creative design, A/B testing and retargeting.",
  },
  {
    title: "LinkedIn, Only When It Fits",
    description:
      "LinkedIn advertising is useful for reaching business buyers. For a neighbourhood shop, it is usually not the first place to spend.",
  },
  {
    title: "Reporting That Prevents Waste",
    description:
      "We offer performance tracking, ROI analysis, dashboards and monthly reports. Reporting is not an extra decoration. It shows which activity to continue and which to stop.",
  },
];

const growthStages = [
  {
    stage: "Just starting out",
    description:
      "Get the basics right: a complete Google Business Profile, correct contact details, genuine photos, a simple mobile-friendly web page and a quick way for customers to reach you.",
  },
  {
    stage: "Ready for more enquiries",
    description:
      "Add one paid channel with proper tracking. Choose Google Search if people already look for your service, or Meta if they need to see your product to want it.",
  },
  {
    stage: "Growing steadily",
    description:
      "Invest in SEO content, retargeting and better landing pages. Expand to new areas or services based on what has worked.",
  },
];

const moneySavingHabits = [
  "Fix your website first. Slow pages and broken forms waste advertising money.",
  "Focus on one or two channels. Thin effort across many platforms rarely teaches you anything.",
  "Use real photos and videos. Your team can often capture useful material on a good phone.",
  "Reply quickly. A missed call can mean a lost customer you already paid to reach.",
  "Record lead quality. Tell your marketing team which enquiries were useful.",
  "Reuse good content. One customer question can become a web page, a post and a short video.",
  "Plan for festivals early. Prepare Diwali, Eid and wedding season offers before the rush.",
  "Review monthly. Stop what is not helping and strengthen what is.",
];

const focusedPlans = [
  {
    business: "A salon in Indira Nagar",
    plan:
      "Might begin with its map listing, honest customer reviews and Instagram offers aimed at nearby areas.",
  },
  {
    business: "A coaching institute in Aliganj",
    plan:
      "Might use search ads before admission season, with a short enquiry form and quick follow-up calls.",
  },
  {
    business: "A chikankari seller in Chowk",
    plan:
      "Might invest in good product photography, a simple online catalogue and Meta Ads.",
  },
  {
    business: "A manufacturer in Chinhat",
    plan:
      "Might start with product pages and SEO, then test LinkedIn for business buyers.",
  },
];

const informationNeeded = [
  "Your main products or services and which ones you most want to sell",
  "The areas you serve",
  "Your monthly marketing budget",
  "Your current website and social pages",
  "Past advertising results, if any",
  "Who will answer new enquiries",
];

const faqs = [
  {
    question: "How much do your digital marketing services cost?",
    answer:
      "It depends on your goals and the services chosen. Contact us for a quotation.",
  },
  {
    question: "Can a small business afford digital marketing?",
    answer:
      "Often, yes. Start with the basics and a focused plan.",
  },
  {
    question: "Which service should I choose first?",
    answer:
      "For most local businesses, start with a Google Business Profile.",
  },
  {
    question: "Is the advertising budget separate from your fee?",
    answer:
      "Ask for both as separate amounts in your written quotation.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Ads can bring traffic quickly. SEO usually takes months.",
  },
  {
    question: "Do you guarantee leads or sales?",
    answer:
      "No. Results depend on many factors.",
  },
  {
    question: "Can I increase my budget later?",
    answer:
      "Yes. Expand once tracking shows what works.",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Affordable Digital Marketing Services in Lucknow That Respect Your
              Budget
            </h2>

            <p>
              Many small business owners in Lucknow want to market online but
              hesitate for one reason: cost. A family sweet shop, a new boutique
              or a growing coaching centre cannot spend like a national brand,
              and should not have to.
            </p>

            <p>
              Affordable digital marketing does not mean doing everything at the
              lowest possible price. It means spending on the activities most
              likely to bring you customers, skipping what you do not need yet,
              and checking results before you spend more.
            </p>

            <p>
              Zentrix Infotech offers digital marketing services for businesses
              in Lucknow, with offices in Moradabad and Ghaziabad. Our services
              include search engine optimisation, local SEO, Google Ads, Meta
              Ads, LinkedIn advertising, Google Business Profile management and
              reporting. This guide explains how to use them sensibly when every
              rupee counts.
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
              Affordable Is Not the Same as Cheap
            </h3>

            <p>
              A very low quote can look attractive. Before accepting it, ask
              what is actually included. A package may promise many posts but no
              strategy, no tracking and no one to answer your questions. Some
              very cheap offers rely on bought followers, copied content or
              poor-quality links, which can harm your brand and your visibility.
            </p>

            <p>An affordable service should give you:</p>

            <ul className="ml-4 list-disc space-y-2">
              {affordableServicePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Value is measured by what you get for your money, not by the size
              of the invoice alone.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Understand Where Your Money Goes
            </h3>

            <p>
              Digital marketing costs usually fall into separate parts. Knowing
              them helps you compare proposals fairly.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Cost
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      What it pays for
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Questions to ask
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {costTable.map((row) => (
                    <tr key={row.cost} className="border-b border-gray-100">
                      <td className="px-3 py-3">{row.cost}</td>
                      <td className="px-3 py-3">{row.paysFor}</td>
                      <td className="px-3 py-3">{row.questions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Ask also about taxes, setup charges, contract length and
              cancellation terms. A quote that is clear on these points is
              easier to trust than one that is simply low.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Services That Can Give Good Value on a Small Budget
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {valueServices.map((service) => (
                <li key={service.title}>
                  <strong>{service.title}:</strong> {service.description}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Where to Start: Match the Plan to Your Stage
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {growthStages.map((stage) => (
                <li key={stage.stage}>
                  <strong>{stage.stage}.</strong> {stage.description}
                </li>
              ))}
            </ul>

            <p>
              You do not have to move through these stages on a fixed schedule.
              Move when your numbers, staff and stock are ready.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How to Judge Whether Your Spending Works
            </h3>

            <p>Two simple figures help.</p>

            <p>
              <strong>Cost per enquiry</strong> is your total marketing spend
              divided by the number of genuine enquiries. As an example of the
              arithmetic only, if you spend ₹10,000 in total and receive 40
              genuine enquiries, each one costs ₹250.
            </p>

            <p>
              <strong>Cost per customer</strong> is your total spend divided by
              the number of new customers. If 8 of those 40 enquiries buy, each
              customer costs ₹1,250.
            </p>

            <p>
              These figures are not a promise or a typical result. Whether
              ₹1,250 is good depends on your profit. It may be excellent for a
              modular kitchen business and far too high for a shop selling
              low-priced items. Also consider whether customers come back and
              buy again.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Money-Saving Habits That Protect Results
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {moneySavingHabits.map((habit) => (
                <li key={habit}>{habit}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Examples of Focused Plans for Lucknow Businesses
            </h3>

            <p>
              These are illustrations to discuss, not fixed packages or client
              results.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {focusedPlans.map((item) => (
                <li key={item.business}>
                  <strong>{item.business}</strong> {item.plan}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Work with Zentrix Infotech?
            </h3>

            <p>
              Besides digital marketing, Zentrix Infotech offers web
              development, UI/UX design, mobile apps, software development and
              cloud solutions. If your campaigns need a better landing page or
              your business needs a new website, marketing and development can
              be planned together.
            </p>

            <p>
              We suggest beginning with a conversation about your goal and the
              amount you can comfortably spend. From there, we can discuss which
              services to include now and which to leave for later. Ask for the
              scope, fees and advertising budget in writing before you approve
              anything.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What We Need from You
            </h3>

            <p>A focused plan starts with good information. Please be ready to share:</p>

            <ul className="ml-4 list-disc space-y-2">
              {informationNeeded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Start Small and Grow with Confidence
            </h3>

            <p>
              You do not need a huge budget to take your first sensible step
              online. You need a clear goal, an honest plan, patience and
              regular measurement. No company can guarantee rankings or sales,
              but careful spending gives you a better chance of learning what
              works.
            </p>

            <p>
              Discuss your budget with Zentrix Infotech. Call{" "}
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
                    href="/services/cloud-solutions"
                    className="text-blue-600 hover:underline"
                  >
                    Cloud Solutions Services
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
              currentSlug="/affordable-digital-marketing-services-in-lucknow"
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