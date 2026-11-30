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
      name: "How many agencies should I compare?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Three is usually a practical number.",
      },
    },
    {
      "@type": "Question",
      name: "Should I tell an agency my budget?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A range helps it propose a realistic plan.",
      },
    },
    {
      "@type": "Question",
      name: "Freelancer or agency: which is better?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the skills and support you need.",
      },
    },
    {
      "@type": "Question",
      name: "What should a proposal include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Goals, tasks, fees, ad budget, timeline, reporting and terms.",
      },
    },
    {
      "@type": "Question",
      name: "Who should own the advertising accounts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your business should, with agency access.",
      },
    },
    {
      "@type": "Question",
      name: "How long before I judge results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Review progress monthly. SEO often needs several months.",
      },
    },
    {
      "@type": "Question",
      name: "Is a guaranteed ranking a good sign?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Rankings cannot be guaranteed.",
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

const successGoals = [
  "More phone calls from nearby customers",
  "More admission, booking or quotation enquiries",
  "More online orders",
  "Better visibility for a new branch or product",
  "Lower cost for each genuine lead",
];

const helpOptions = [
  {
    option: "Freelancer",
    suits: "You need one clear skill, such as ads or design",
    check: "Availability and backup",
  },
  {
    option: "Agency",
    suits: "You need several skills working together",
    check: "Who actually handles your account",
  },
  {
    option: "In-house hire",
    suits: "You have steady daily work and can supervise it",
    check: "Salary, training and tools",
  },
  {
    option: "Mix of these",
    suits: "Your team can do some tasks but needs expert help",
    check: "Who is responsible for what",
  },
];

const briefOutline = [
  {
    label: "Business",
    value: "What you sell and where you operate",
  },
  {
    label: "Customers",
    value: "Who buys and how they usually find you",
  },
  {
    label: "Goal",
    value: "The main result you want",
  },
  {
    label: "Priority",
    value: "The products or services to promote first",
  },
  {
    label: "Past efforts",
    value: "What you tried and what happened",
  },
  {
    label: "Assets",
    value: "Website, social pages, Google listing, photos",
  },
  {
    label: "Budget range",
    value: "What you can spend each month",
  },
  {
    label: "Team",
    value: "Who will approve work and answer leads",
  },
  {
    label: "Timing",
    value: "Start date and important seasons",
  },
];

const shortlistChecks = [
  "Is there a working website with clear contact details?",
  "Are its services explained plainly?",
  "Can you find real client work or feedback?",
  "Does it reply to your enquiry promptly and politely?",
  "Is its location stated honestly?",
];

const discoveryQuestions = [
  "What would you look at first, and why?",
  "Which channels would you leave out for now?",
  "What could stop this plan from working?",
  "Who will do the work, and who will we speak to?",
  "What do you need from us each week?",
];

const proposalPoints = [
  "Goal",
  "Channels",
  "Monthly tasks",
  "Number of creatives or content pieces",
  "Management fee",
  "Advertising budget",
  "Setup charges",
  "Taxes",
  "Reporting schedule",
  "Expected timeline",
];

const scorecard = [
  {
    factor: "Understanding of your business and goal",
    weight: "25%",
  },
  {
    factor: "Quality and logic of the plan",
    weight: "25%",
  },
  {
    factor: "Relevant work and references",
    weight: "20%",
  },
  {
    factor: "Communication and reporting",
    weight: "15%",
  },
  {
    factor: "Price and terms",
    weight: "15%",
  },
];

const agreementQuestions = [
  "What exactly will be delivered, and by when?",
  "Who owns the domain, website, advertising accounts and Google Business Profile?",
  "Who owns the content, designs and videos?",
  "Is advertising money paid directly to the platform or through the agency?",
  "How long is the agreement, and how can it be ended?",
  "What access and files will be returned at the end?",
  "How will customer data be protected?",
];

const firstMonthTasks = [
  "Agree on contacts and meeting times",
  "Share access safely",
  "Review your website and listings",
  "Set up tracking",
  "Record starting numbers",
  "Approve the first activities",
];

const reviewQuestions = [
  "Are enquiries relevant to what we sell?",
  "What is the cost of each enquiry and customer?",
  "What did the agency learn and change?",
  "Did our own team respond to leads quickly?",
  "What should continue, change or stop?",
];

const commonMistakes = [
  {
    title: "Choosing on price alone",
    description:
      "Two quotes with different amounts may cover very different work. Compare the tasks, quantities and terms before comparing totals.",
  },
  {
    title: "Asking for every channel at once",
    description:
      "A small budget spread across search, social media, video and email may be too thin to teach you anything. Start where your customers are most likely to act.",
  },
  {
    title: "Ignoring your own follow-up",
    description:
      "An agency can bring an enquiry, but your team usually has to answer it. Decide who will call back, how quickly and where each lead will be recorded.",
  },
  {
    title: "Judging only by social media pages",
    description:
      "A busy page shows that content is being posted. It does not show whether clients receive useful enquiries. Ask how success was measured.",
  },
  {
    title: "Skipping the local picture",
    description:
      "Explain your localities, delivery area, customer languages and busy seasons. A campaign for a neighbourhood clinic in Indira Nagar should not be planned like a national online store. Ask how the agency would handle Hindi and English messaging, festival periods such as Diwali and Eid, and enquiries that arrive on WhatsApp.",
  },
  {
    title: "Leaving expectations unspoken",
    description:
      "If you expect weekly calls, two videos a month or replies on weekends, say so before signing. Anything important should appear in the written scope.",
  },
];

const zentrixServices = [
  "SEO",
  "Local SEO",
  "Google Ads",
  "Meta Ads",
  "LinkedIn advertising",
  "Google Business Profile management",
  "Analytics and reporting",
  "Web development",
  "UI/UX design",
  "Mobile apps",
  "Software development",
  "Cloud solutions",
];

const faqs = [
  {
    question: "How many agencies should I compare?",
    answer:
      "Three is usually a practical number.",
  },
  {
    question: "Should I tell an agency my budget?",
    answer:
      "Yes. A range helps it propose a realistic plan.",
  },
  {
    question: "Freelancer or agency: which is better?",
    answer:
      "It depends on the skills and support you need.",
  },
  {
    question: "What should a proposal include?",
    answer:
      "Goals, tasks, fees, ad budget, timeline, reporting and terms.",
  },
  {
    question: "Who should own the advertising accounts?",
    answer:
      "Your business should, with agency access.",
  },
  {
    question: "How long before I judge results?",
    answer:
      "Review progress monthly. SEO often needs several months.",
  },
  {
    question: "Is a guaranteed ranking a good sign?",
    answer:
      "No. Rankings cannot be guaranteed.",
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
              How to Choose a Digital Marketing Agency in Lucknow: A
              Step-by-Step Guide
            </h2>

            <p>
              Choosing a digital marketing agency is a hiring decision. The
              agency will speak to your customers, spend your money and use
              accounts that carry your business name. A friendly meeting and an
              attractive price are not enough to decide.
            </p>

            <p>
              A simple process helps. In this guide you will define what you
              need, prepare a short brief, shortlist companies, compare
              proposals fairly, check the contract and plan the first month.
              Whether you run a showroom in Hazratganj, a school in Aliganj or a
              factory in Chinhat, you can use the same steps.
            </p>

            <p>
              This guide is published by Zentrix Infotech, which provides
              digital marketing services and serves Lucknow businesses from
              offices in Moradabad and Ghaziabad. Use it to evaluate us as
              carefully as anyone else.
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
              Step 1: Decide What Success Means
            </h3>

            <p>
              &ldquo;We want to grow online&rdquo; is too vague to guide anyone.
              Name one main goal for the next six months, such as:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {successGoals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>

            <p>
              Write down your current position too. How many enquiries do you
              receive in a normal month, and where do they come from? Even a
              rough count gives you something to compare with later.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 2: Choose the Type of Help
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Option
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      May suit you if
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Check first
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {helpOptions.map((row) => (
                    <tr key={row.option} className="border-b border-gray-100">
                      <td className="px-3 py-3">{row.option}</td>
                      <td className="px-3 py-3">{row.suits}</td>
                      <td className="px-3 py-3">{row.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              None of these is always better. The right choice depends on your
              workload, budget and how much time you can give.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 3: Write a One-Page Brief
            </h3>

            <p>
              Give every shortlisted company the same information. Copy this
              outline:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {briefOutline.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              ))}
            </ul>

            <p>
              Sharing a budget range helps companies propose something
              realistic. It also shows which ones can plan sensibly within it.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 4: Build a Shortlist of Three
            </h3>

            <p>
              Ask business contacts for names, search online and look at
              directories. Then do a quick check of each company:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {shortlistChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Three is usually enough to compare without exhausting your time.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 5: Hold a Discovery Meeting
            </h3>

            <p>
              The first meeting should be a two-way conversation. Notice whether
              the company asks about your margins, delivery area, sales process
              and customer objections, or only presents a package.
            </p>

            <p>Ask these questions:</p>

            <ol className="ml-4 list-decimal space-y-2">
              {discoveryQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>

            <p>
              The second question is especially useful. A thoughtful adviser can
              explain what you do not need yet.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 6: Compare Written Proposals
            </h3>

            <p>
              Ask each company to cover the same points:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {proposalPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <p>
              Then score each from 1 to 5, using weights like these.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Factor
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Suggested weight
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {scorecard.map((row) => (
                    <tr key={row.factor} className="border-b border-gray-100">
                      <td className="px-3 py-3">{row.factor}</td>
                      <td className="px-3 py-3">{row.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Multiply each score by its weight and add the results. Change the
              weights if something matters more to you. The scorecard supports
              your judgment; it does not replace it.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 7: Verify the Claims
            </h3>

            <p>
              Ask what the company’s role was in the examples it shows. A
              website screenshot does not tell you who ran the advertising or
              what happened afterwards. If possible, speak to a client
              reference. Ask about response time, unexpected charges and how
              problems were handled.
            </p>

            <p>
              Be cautious about guaranteed first-page rankings, guaranteed
              sales, bought followers and fake reviews.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 8: Check the Agreement
            </h3>

            <p>
              Before paying, make sure the written terms answer these questions:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {agreementQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>

            <p>
              Keep your business as owner of important accounts and give the
              agency the access it needs. Avoid sharing personal passwords. For
              large or unclear agreements, take legal advice.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 9: Plan the First 30 Days
            </h3>

            <p>
              A good start prevents confusion later. In the first month, expect
              to:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {firstMonthTasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>

            <p>
              Do not judge SEO by one month of rankings; it usually takes
              longer. You can judge whether promised tasks were done,
              communication was clear and tracking is working.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Step 10: Review and Decide
            </h3>

            <p>
              At around three months, sit down with the numbers. Ask:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {reviewQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>

            <p>
              If results are weak, look for the cause before reacting. The
              problem may be targeting, the offer, the website, price or
              follow-up.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Common Mistakes When Choosing an Agency
            </h3>

            <p>Even careful business owners can make these errors.</p>

            <ul className="ml-4 list-disc space-y-2">
              {commonMistakes.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}.</strong> {item.description}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Where Zentrix Infotech Fits
            </h3>

            <p>Our digital marketing services include:</p>

            <ul className="ml-4 list-disc space-y-2">
              {zentrixServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            <p>
              That combination may suit you if your marketing also needs website
              or technical work. If you only need a single small task, discuss
              that openly so we can both decide whether it is a good fit.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Start with Your Brief
            </h3>

            <p>
              The best choice usually becomes clearer when every company answers
              the same questions. Prepare your one-page brief, compare proposals
              and keep the decision in writing.
            </p>

            <p>
              Send your brief to Zentrix Infotech. Email{" "}
              <a
                href="mailto:info@zentrixinfotech.com"
                className="text-blue-600 hover:underline"
              >
                info@zentrixinfotech.com
              </a>
              , call{" "}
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
              currentSlug="/how-to-choose-a-digital-marketing-agency-in-lucknow"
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