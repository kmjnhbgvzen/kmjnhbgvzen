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
      name: "What are digital marketing solutions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Combinations of online activities chosen to solve a specific business problem.",
      },
    },
    {
      "@type": "Question",
      name: "Which solution should I start with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with the problem costing you the most customers.",
      },
    },
    {
      "@type": "Question",
      name: "Can I choose only one service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Discuss it with us. A focused start is often sensible.",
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
      name: "Do you improve websites too?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We offer web development and UI/UX design.",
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
      name: "How much will it cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on scope and advertising budget. Ask for a quotation.",
      },
    },
    {
      "@type": "Question",
      name: "Do you have a Lucknow office?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our offices are in Moradabad and Ghaziabad. We serve Lucknow businesses.",
      },
    },
  ],
};

const problemTable = [
  {
    problem: "Nearby customers cannot find you",
    startingPoint: "Google Business Profile and local SEO",
    measure: "Calls and direction requests",
  },
  {
    problem: "You need enquiries soon",
    startingPoint: "Google Search Ads",
    measure: "Genuine enquiries and cost per enquiry",
  },
  {
    problem: "People do not know your products",
    startingPoint: "Meta Ads and creative work",
    measure: "Reach, messages and visits",
  },
  {
    problem: "Website visitors do not contact you",
    startingPoint: "Landing page and form improvements",
    measure: "Share of visitors who enquire",
  },
  {
    problem: "You need business buyers",
    startingPoint: "SEO and LinkedIn Ads",
    measure: "Qualified leads",
  },
  {
    problem: "You cannot tell what is working",
    startingPoint: "Tracking and reporting",
    measure: "Results by channel",
  },
];

const solutions = [
  {
    title: "Get Found by Customers Nearby",
    problem:
      "Your shop, clinic or institute is good, but people searching your area see others first.",
    action:
      "We optimise your Google Business Profile, work on local citations, plan regular posts and support review management. Local SEO improves the pages and details that connect your business with local searches.",
    provide:
      "A correct name, address, phone number and timings, genuine photos and quick answers about your services.",
    note:
      "Distance, competition and other factors affect local results. No one can promise that you will appear first for every search.",
  },
  {
    title: "Bring in Enquiries Sooner",
    problem:
      "A new branch has opened, a season is approaching or sales have slowed, and you cannot wait for organic growth.",
    action:
      "We manage Google Ads across Search, Display, Shopping and YouTube campaigns, with keyword research, ad copy, bid management and conversion tracking. Search ads are often a sensible first choice when people are already looking for what you sell.",
    provide:
      "A clear offer, an advertising budget and someone to answer enquiries promptly.",
    note:
      "Visibility from ads stops when spending stops. A weak offer or slow follow-up can waste even a well-run campaign.",
  },
  {
    title: "Build Interest in Your Products",
    problem:
      "People would like your products if they saw them, but they are not searching for your brand.",
    action:
      "Our Meta Ads service for Facebook and Instagram includes audience targeting, creative design, A/B testing and retargeting. We test different messages and show reminders to people who have already shown interest.",
    provide:
      "Real product photos or videos, prices or price ranges where possible and a simple way to order.",
    note:
      "Likes are not sales. Judge the work by messages, orders and the quality of enquiries.",
  },
  {
    title: "Turn More Visitors into Enquiries",
    problem:
      "People reach your website and leave without calling, filling in a form or buying.",
    action:
      "Our web development and UI/UX design teams can improve page speed, mobile layout, headings, calls to action, forms and checkout. A focused landing page can match the exact promise made in your advertisement.",
    provide:
      "Information about common customer doubts, such as price, delivery, timings or warranty.",
    note:
      "Test changes and compare results over a reasonable period. A few visits are not enough to prove that one version is better.",
  },
  {
    title: "Earn Lasting Search Visibility",
    problem:
      "You depend entirely on paid ads or word of mouth.",
    action:
      "Our SEO work covers keyword optimisation, technical SEO and content strategy. We help build useful pages around your services and the questions buyers ask.",
    provide:
      "Your knowledge of the trade. The best content often comes from the questions your staff answer every day.",
    note:
      "SEO usually takes months, and search results can change. Think of it as steady work, not a one-time fix.",
  },
  {
    title: "Reach Business Buyers",
    problem:
      "Your customers are companies, and several people may be involved before a purchase is approved.",
    action:
      "We combine SEO for product and service searches with LinkedIn advertising, including sponsored content, message ads, lead generation forms and account targeting.",
    provide:
      "Details of your ideal client, product specifications, certifications you actually hold and a sales person who follows up.",
    note:
      "Business sales can take a long time. Track progress from enquiry to quotation to order.",
  },
  {
    title: "See What Is Really Working",
    problem:
      "Money goes out every month, but you cannot say what it brought back.",
    action:
      "We offer performance tracking, ROI analysis, dashboards and monthly reports. Important actions such as forms, calls and purchases are tracked where possible.",
    provide:
      "Feedback on which leads were genuine and which became customers.",
    note:
      "Not every walk-in or phone call can be traced perfectly. Ask customers how they heard about you as a simple extra check.",
  },
];

const approachSteps = [
  {
    title: "Listen",
    description:
      "Tell us your goal, problem, customers and budget.",
  },
  {
    title: "Check",
    description:
      "We review your website, listings, social pages and past campaigns.",
  },
  {
    title: "Prioritise",
    description:
      "We agree on what to fix first and how success will be measured.",
  },
  {
    title: "Act",
    description:
      "We carry out the agreed work and set up tracking.",
  },
  {
    title: "Review",
    description:
      "We study the numbers with you and decide the next step.",
  },
];

const zentrixServices = [
  "Digital marketing",
  "Web development",
  "UI/UX design",
  "Mobile apps",
  "Software development",
  "Cloud solutions",
];

const costFactors = [
  "The number of problems you want to solve",
  "Channels used",
  "Competition",
  "Content and design needs",
  "Website work",
  "Advertising budget",
];

const faqs = [
  {
    question: "What are digital marketing solutions?",
    answer:
      "Combinations of online activities chosen to solve a specific business problem.",
  },
  {
    question: "Which solution should I start with?",
    answer:
      "Start with the problem costing you the most customers.",
  },
  {
    question: "Can I choose only one service?",
    answer:
      "Discuss it with us. A focused start is often sensible.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Ads can bring traffic quickly. SEO usually takes months.",
  },
  {
    question: "Do you improve websites too?",
    answer:
      "Yes. We offer web development and UI/UX design.",
  },
  {
    question: "Do you guarantee leads or sales?",
    answer:
      "No. Results depend on many factors.",
  },
  {
    question: "How much will it cost?",
    answer:
      "It depends on scope and advertising budget. Ask for a quotation.",
  },
  {
    question: "Do you have a Lucknow office?",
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
              Digital Marketing Solutions in Lucknow Built Around Your Business
              Problems
            </h2>

            <p>
              Most business owners do not wake up wanting &ldquo;SEO&rdquo; or
              &ldquo;pay-per-click&rdquo;. They want the phone to ring, the
              showroom to be busier, the admission forms to fill up or the
              website to bring orders. Digital tools matter only when they solve
              a problem like these.
            </p>

            <p>
              That is the difference between a service and a solution. A service
              is an activity, such as running an advertisement. A solution
              begins with what is going wrong, picks the right activities and
              checks whether the problem is getting better.
            </p>

            <p>
              Zentrix Infotech provides digital marketing solutions for
              businesses in Lucknow, with offices in Moradabad and Ghaziabad. We
              combine search, advertising, local listings and reporting,
              supported by our website and software development work. Start
              below with the problem that sounds most like yours.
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
              Find Your Problem First
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Your problem
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Likely starting point
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      What to measure
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {problemTable.map((row) => (
                    <tr key={row.problem} className="border-b border-gray-100">
                      <td className="px-3 py-3">{row.problem}</td>
                      <td className="px-3 py-3">{row.startingPoint}</td>
                      <td className="px-3 py-3">{row.measure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              This table gives a first direction, not a diagnosis. Many
              businesses have more than one problem, and the order in which you
              solve them matters.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Digital Marketing Solutions
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {solutions.map((solution) => (
                <li key={solution.title}>
                  <strong>Solution: {solution.title}</strong>
                  <p className="mt-2">
                    <strong>The problem:</strong> {solution.problem}
                  </p>
                  <p>
                    <strong>What we do:</strong> {solution.action}
                  </p>
                  <p>
                    <strong>What you provide:</strong> {solution.provide}
                  </p>
                  <p>
                    <strong>Keep in mind:</strong> {solution.note}
                  </p>
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How the Solutions Work Together
            </h3>

            <p>
              Imagine a furniture business in Chinhat. A complete map listing
              helps nearby buyers find it. Search ads reach people looking for a
              particular item. Meta Ads show new designs. A clear web page
              collects quotation requests. Reporting shows which of these
              produced serious buyers.
            </p>

            <p>
              This is an illustration, not a client case study. Your mix may be
              much smaller. Start with the weakest link: there is little value
              in sending more visitors to a page that does not work, or
              collecting leads that no one calls.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Approach
            </h3>

            <ol className="ml-4 list-decimal space-y-2">
              {approachSteps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}.</strong> {step.description}
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Zentrix Infotech
            </h3>

            <p>Our services include:</p>

            <ul className="ml-4 list-disc space-y-2">
              {zentrixServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            <p>
              When a marketing problem turns out to be a website or process
              problem, it can be discussed with the same company.
            </p>

            <p>
              Ask us for a written scope, separate figures for service fees and
              advertising spend, a reporting schedule and ownership of accounts
              and data. Clear terms make the work easier for both sides.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Affects the Cost?
            </h3>

            <p>Cost depends on:</p>

            <ul className="ml-4 list-disc space-y-2">
              {costFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>

            <p>
              You do not have to buy everything at once. Choose the most urgent
              problem, solve it well and then expand.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Tell Us What You Want to Fix
            </h3>

            <p>
              Whether you run a store in Hazratganj, a clinic in Indira Nagar or
              a company serving clients across India, begin with one honest
              question: what is stopping more customers from choosing you? We
              can help you find a practical answer. Results vary by business, so
              we do not promise fixed rankings or sales.
            </p>

            <p>
              Speak with Zentrix Infotech. Call{" "}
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
              currentSlug="/digital-marketing-solutions-in-lucknow"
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