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
      name: "What digital marketing services do you offer in Lucknow?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SEO, local SEO, Google Ads, Meta Ads, LinkedIn Ads, Google Business Profile management and reporting.",
      },
    },
    {
      "@type": "Question",
      name: "How long does SEO take to show results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually several months. It depends on competition and your website’s current condition.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can paid ads bring enquiries?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ads can start bringing traffic soon after approval. Enquiries are not guaranteed.",
      },
    },
    {
      "@type": "Question",
      name: "How much budget do I need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your goals, industry and area. Start modestly and scale what works.",
      },
    },
    {
      "@type": "Question",
      name: "Can you guarantee a number one ranking on Google?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. No honest agency can guarantee a specific ranking.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a website for digital marketing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It is strongly recommended. We can also develop one for you.",
      },
    },
    {
      "@type": "Question",
      name: "Will I receive performance reports?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We provide performance tracking and monthly reports.",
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

const digitalMarketingBenefits = [
  {
    title: "Reach the right people",
    description:
      "Target by location, interest, search term or job role instead of printing one message for everyone.",
  },
  {
    title: "Start with a budget you control",
    description:
      "Test a small campaign, learn from it and spend more only where it works.",
  },
  {
    title: "Measure results",
    description:
      "See how many people viewed, clicked, called or filled in a form.",
  },
  {
    title: "Build trust before the first visit",
    description:
      "Reviews, photos and helpful content let buyers check you out in advance.",
  },
  {
    title: "Stay visible all year",
    description:
      "Support regular sales and plan ahead for Diwali, Eid, the wedding season and admission season.",
  },
];

const digitalMarketingServices = [
  {
    title: "Search Engine Optimisation (SEO)",
    description:
      "SEO helps your website appear in unpaid search results when people look for what you sell. Our work includes keyword optimisation, technical SEO, content strategy and local SEO.",
    extra:
      "We look at how your customers actually search, such as “orthopaedic clinic near me” or “modular kitchen in Lucknow”. We then work on page titles, headings, content, internal links, mobile experience and loading speed. SEO takes patience. Results usually build over months, not days, and no honest agency can guarantee the first position on Google.",
  },
  {
    title: "Local SEO and Google Business Profile",
    description:
      "For shops, clinics, salons, restaurants and institutes, the map listing is often the first impression. We help optimise your Google Business Profile with accurate categories, services, timings, photos and regular posts. We also support local citations and review management.",
    extra:
      "Good review management means asking real customers for honest feedback and replying politely, including to complaints. It never means writing fake reviews, which can damage your reputation and your listing.",
  },
  {
    title: "Google Ads Management",
    description:
      "Google Ads can put your business before searchers soon after a campaign is approved. We manage Search, Display, Shopping and YouTube campaigns, covering keyword research, ad copy, bid management and conversion tracking.",
    extra:
      "Search ads suit people who are ready to act. Shopping ads suit online stores. Display and YouTube ads help build awareness. We choose the mix according to your goal, so your budget is not spread thinly across everything.",
  },
  {
    title: "Meta Ads: Facebook and Instagram",
    description:
      "Facebook and Instagram are useful for products and services that people discover visually, such as fashion, food, interiors, events and real estate. Our Meta Ads service includes audience targeting, creative design, A/B testing and retargeting.",
    extra:
      "A/B testing compares two versions of an advertisement to see which performs better. Retargeting shows your message again to people who have already visited or engaged, reminding them to complete an enquiry or purchase.",
  },
  {
    title: "LinkedIn Advertising",
    description:
      "If you sell to other businesses, LinkedIn helps you reach decision makers by company, industry or job role. We run sponsored content, message ads, lead generation forms and account targeting. It suits IT firms, consultants, training providers, manufacturers and B2B service companies.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Marketing should not be guesswork. We provide performance tracking, ROI analysis, dashboards and monthly reports, so you can see what is working. A useful report answers three questions: what did we spend, what did we get, and what will we change next?",
  },
];

const channelTable = [
  {
    businessType: "Clinic, salon or repair service",
    startingPoint: "Local SEO and Google Search Ads",
    goal: "Calls and appointments",
  },
  {
    businessType: "Boutique or fashion brand",
    startingPoint: "Meta Ads and SEO",
    goal: "Online orders and messages",
  },
  {
    businessType: "Real estate developer",
    startingPoint: "Google Ads and Meta Ads",
    goal: "Site visit enquiries",
  },
  {
    businessType: "School or coaching institute",
    startingPoint: "Search Ads, local SEO and Meta Ads",
    goal: "Admission enquiries",
  },
  {
    businessType: "B2B supplier or IT firm",
    startingPoint: "SEO and LinkedIn Ads",
    goal: "Qualified leads",
  },
  {
    businessType: "Restaurant or cafe",
    startingPoint: "Google Business Profile and Instagram",
    goal: "Visits and orders",
  },
];

const marketingProcess = [
  {
    title: "Understand your business",
    description:
      "We discuss your products, service areas, ideal customers, competitors, budget and goals.",
  },
  {
    title: "Review your current presence",
    description:
      "We check your website, search visibility, Google listing, social pages and any past campaigns.",
  },
  {
    title: "Build a plan",
    description:
      "We agree on channels, target keywords, audiences, content, budget and the numbers that will define success.",
  },
  {
    title: "Set up tracking",
    description:
      "Calls, form submissions, purchases and other actions are tracked wherever possible, so results can be measured from the start.",
  },
  {
    title: "Launch",
    description:
      "We publish campaigns and begin SEO improvements.",
  },
  {
    title: "Optimise",
    description:
      "We refine keywords, audiences, creatives, bids and landing pages based on performance.",
  },
  {
    title: "Report and plan ahead",
    description:
      "You receive a clear summary and the next actions.",
  },
];

const zentrixApproach = [
  {
    title: "Focus on return",
    description:
      "We connect activity to enquiries and sales, not only likes and views.",
  },
  {
    title: "Transparency",
    description:
      "You should know where your money goes and what it produces.",
  },
  {
    title: "Room to grow",
    description:
      "Begin with one or two channels and expand when the numbers support it.",
  },
  {
    title: "Plain communication",
    description:
      "We explain reports in everyday language.",
  },
];

const costFactors = [
  "The services you choose",
  "The number of platforms",
  "Competition in your industry",
  "Content and design needs",
  "Your target area",
];

const resultTips = [
  "Replying to calls, messages and form enquiries quickly.",
  "Sharing real photos and videos of your products, team and work.",
  "Telling us which leads became customers and which were not suitable.",
  "Keeping prices, timings and offers up to date.",
  "Asking satisfied customers for honest reviews.",
  "Giving SEO enough time before judging it.",
];

const faqs = [
  {
    question: "What digital marketing services do you offer in Lucknow?",
    answer:
      "SEO, local SEO, Google Ads, Meta Ads, LinkedIn Ads, Google Business Profile management and reporting.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "Usually several months. It depends on competition and your website’s current condition.",
  },
  {
    question: "How quickly can paid ads bring enquiries?",
    answer:
      "Ads can start bringing traffic soon after approval. Enquiries are not guaranteed.",
  },
  {
    question: "How much budget do I need?",
    answer:
      "It depends on your goals, industry and area. Start modestly and scale what works.",
  },
  {
    question: "Can you guarantee a number one ranking on Google?",
    answer:
      "No. No honest agency can guarantee a specific ranking.",
  },
  {
    question: "Do I need a website for digital marketing?",
    answer:
      "It is strongly recommended. We can also develop one for you.",
  },
  {
    question: "Will I receive performance reports?",
    answer:
      "Yes. We provide performance tracking and monthly reports.",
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
              Digital Marketing Services in Lucknow That Help Your Business Grow
            </h2>

            <p>
              A customer in Gomti Nagar wants a dentist. A family in Aliganj is
              comparing coaching institutes. A retailer in another state is
              looking for a chikankari supplier. In each case, the search may
              well begin on a phone. The businesses that appear at that moment,
              with clear information and a good reason to get in touch, have a
              real advantage.
            </p>

            <p>
              That is what good digital marketing does. It places your business
              in front of people who are already interested, or likely to be,
              and gives them an easy next step.
            </p>

            <p>
              Zentrix Infotech offers digital marketing services in Lucknow for
              businesses that want more enquiries, calls, visits and online
              sales. We serve Lucknow and the rest of Uttar Pradesh, with
              offices in Moradabad and Ghaziabad. Our work covers search engine
              optimisation, Google Ads, Meta Ads, LinkedIn advertising, Google
              Business Profile management and performance reporting.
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
              Why Digital Marketing Matters for Lucknow Businesses
            </h3>

            <p>
              Lucknow is a diverse market. Traditional trade in Chowk and
              Aminabad sits alongside real estate projects, hospitals, schools,
              hotels, restaurants, software firms and new startups. Competition
              for attention is strong, and word of mouth alone may not be
              enough.
            </p>

            <p>Digital marketing helps you:</p>

            <ul className="ml-4 list-disc space-y-2">
              {digitalMarketingBenefits.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.description}
                </li>
              ))}
            </ul>

            <p>
              Offline promotion still has a place. Digital channels add
              something that a hoarding or pamphlet cannot easily give: a clear
              view of what happened after someone saw your message.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Digital Marketing Services in Lucknow
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {digitalMarketingServices.map((service) => (
                <li key={service.title}>
                  <strong>{service.title}:</strong> {service.description}
                  {service.extra ? <p className="mt-2">{service.extra}</p> : null}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Choosing the Right Channels for Your Business
            </h3>

            <p>
              You do not need every platform. The best plan depends on how your
              customers decide.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Business type
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Good starting point
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Main goal
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {channelTable.map((row) => (
                    <tr key={row.businessType} className="border-b border-gray-100">
                      <td className="px-3 py-3">{row.businessType}</td>
                      <td className="px-3 py-3">{row.startingPoint}</td>
                      <td className="px-3 py-3">{row.goal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              These are starting points, not fixed rules. We review the data and
              adjust the mix as we learn what your customers respond to.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Digital Marketing Process
            </h3>

            <ol className="ml-4 list-decimal space-y-2">
              {marketingProcess.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}:</strong> {step.description}
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Choose Zentrix Infotech
            </h3>

            <p>
              Zentrix Infotech provides web development, UI/UX design, mobile
              apps, software development, cloud solutions and digital
              marketing. This matters because marketing and websites depend on
              each other.
            </p>

            <p>
              An advertisement may bring visitors, but a slow or confusing page
              can lose them. Since we also design and develop websites,
              improvements to landing pages, forms and checkout can be planned
              along with your campaigns.
            </p>

            <p>Our approach is built on:</p>

            <ul className="ml-4 list-disc space-y-2">
              {zentrixApproach.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.description}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Does Digital Marketing Cost in Lucknow?
            </h3>

            <p>The cost depends on:</p>

            <ul className="ml-4 list-disc space-y-2">
              {costFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>

            <p>
              Keep two amounts separate. The first is the advertising budget
              paid to platforms such as Google, Meta or LinkedIn. The second is
              the management fee for planning, running and improving your
              campaigns. Ask for both in writing, along with the scope of work,
              reporting schedule, contract period and cancellation terms.
            </p>

            <p>
              Also confirm that your business owns its advertising accounts,
              website, Google Business Profile and data. This protects you if
              you change agencies later.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How to Get Better Results
            </h3>

            <p>Your agency cannot do it alone. You can improve results by:</p>

            <ul className="ml-4 list-disc space-y-2">
              {resultTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Start Growing Your Business Online
            </h3>

            <p>
              Whether you run a showroom in Hazratganj, a clinic in Indira Nagar
              or a manufacturing unit in Chinhat, a focused digital marketing
              plan can help more of the right people find you. Start with a
              clear goal, track what matters and improve step by step.
            </p>

            <p>
              Talk to Zentrix Infotech today. Call{" "}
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
              </Link>{" "}
              to discuss your digital marketing requirements.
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
              currentSlug="/digital-marketing-services-in-lucknow"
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