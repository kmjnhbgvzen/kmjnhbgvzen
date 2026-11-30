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
      name: "Which is the best digital marketing agency in Lucknow?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your goals and budget. Compare experience, transparency, reporting and written proposals.",
      },
    },
    {
      "@type": "Question",
      name: "What services should an agency offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Commonly SEO, local SEO, paid ads, social media advertising and reporting.",
      },
    },
    {
      "@type": "Question",
      name: "How soon will I see results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Paid ads can bring traffic quickly. SEO usually takes several months.",
      },
    },
    {
      "@type": "Question",
      name: "Can an agency guarantee sales or rankings?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Be cautious of any such guarantee.",
      },
    },
    {
      "@type": "Question",
      name: "Is digital marketing useful for small businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can start with a modest, focused budget.",
      },
    },
    {
      "@type": "Question",
      name: "Is the ad budget included in the agency fee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often not. Ask for both amounts separately in writing.",
      },
    },
    {
      "@type": "Question",
      name: "Does Zentrix Infotech also build websites?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We offer web design and development.",
      },
    },
    {
      "@type": "Question",
      name: "Does Zentrix Infotech have a Lucknow office?",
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
  name: "Digital Marketing Services",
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
    "https://www.zentrixinfotech.com/lucknow/best-digital-marketing-agency-in-lucknow",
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
      name: "Best Digital Marketing Agency in Lucknow",
      item:
        "https://www.zentrixinfotech.com/lucknow/best-digital-marketing-agency-in-lucknow",
    },
  ],
};

const agencyQualities = [
  {
    title: "It starts with your business goal",
    description:
      "A good agency asks questions before offering a package. What do you sell? Who buys it? Which services earn the most? What counts as a good lead? If the first conversation is only about the number of posts per month, the strategy is missing.",
  },
  {
    title: "It chooses channels for a reason",
    description:
      "Not every business needs every platform. Someone with an urgent plumbing problem is likely to search Google. A person discovering a new clothing label may first see it on Instagram. A company buying software may research on Google and LinkedIn. Your agency should explain why each channel is in the plan.",
  },
  {
    title: "It measures meaningful results",
    description:
      "Likes and impressions have some value, but they do not pay salaries. Enquiries, qualified leads, calls, bookings, orders and the cost of getting each one tell you much more.",
  },
  {
    title: "It communicates honestly",
    description:
      "Every campaign involves testing. Some advertisements will not work. A reliable agency says so, explains what it learned and tells you what will change.",
  },
  {
    title: "It protects your ownership",
    description:
      "Your website, domain, advertising accounts, Google Business Profile and customer data should remain yours.",
  },
];

const warningSigns = [
  "Guarantees the first position on Google. Search rankings are decided by Google, and no agency controls them.",
  "Promises a fixed number of sales without studying your product, price or market.",
  "Offers fake reviews or bought followers. These can damage your reputation and break platform rules.",
  "Will not share account access. You should be able to see where your advertising money goes.",
  "Hides the split between ad spend and fees. Both amounts should be written separately.",
  "Sends reports full of numbers but no explanation. A report should lead to a decision.",
  "Pushes a long contract without a clear scope or exit terms.",
];

const hiringQuestions = [
  "What do you need to know about our business before making a plan?",
  "Which channels do you recommend, and why?",
  "Can you show relevant work, and what exactly was your role in it?",
  "How will you track calls, forms and sales?",
  "Who will manage our account day to day?",
  "How often will we receive reports and discuss them?",
  "What is the monthly management fee, and what is the separate advertising budget?",
  "Who owns the accounts, creatives, content and data?",
  "What do you need from our team?",
  "What happens if we want to pause or end the work?",
];

const marketingServices = [
  {
    title: "Search Engine Optimisation",
    description:
      "We work on keyword optimisation, technical SEO, content strategy and local SEO, so that your website has a better chance of appearing when people search for what you offer. SEO is a long-term effort and usually takes months to build.",
  },
  {
    title: "Google Ads Management",
    description:
      "We manage Search, Display, Shopping and YouTube campaigns, including keyword research, ad copy, bid management and conversion tracking. This suits businesses that want to reach interested searchers without waiting for organic rankings.",
  },
  {
    title: "Meta Ads",
    description:
      "Our Facebook and Instagram advertising covers audience targeting, creative design, A/B testing and retargeting. It works well for products and services that benefit from strong visuals.",
  },
  {
    title: "LinkedIn Advertising",
    description:
      "For business-to-business companies, we offer lead generation forms, sponsored content, message ads and account targeting to help you reach relevant professionals.",
  },
  {
    title: "Google Business Profile Management",
    description:
      "We help with profile optimisation, local citations, regular posts and review management. For shops, clinics and service providers, a complete and accurate listing can make it much easier for nearby customers to call or visit.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "We provide performance tracking, ROI analysis, dashboards and monthly reports, so decisions are based on data and not on guesses.",
  },
];

const websiteChecklist = [
  "Loads quickly on a mobile phone",
  "States clearly what you offer and where",
  "Shows an easy way to call, message or enquire",
  "Uses real photos and accurate information",
  "Has tracking set up for important actions",
];

const first90Days = [
  {
    period: "Days 1 to 30",
    title: "Lay the foundation",
    description:
      "Discuss goals, review the website and online presence, research keywords and competitors, set up tracking and fix urgent problems. Launch a small test campaign if you are ready.",
  },
  {
    period: "Days 31 to 60",
    title: "Test and learn",
    description:
      "Compare keywords, audiences and advertisements. Publish useful content, improve the Google Business Profile and check which enquiries are genuine.",
  },
  {
    period: "Days 61 to 90",
    title: "Improve and decide",
    description:
      "Move budget towards what is producing good leads, pause what is not, refine landing pages and set targets for the next quarter.",
  },
];

const industryStrategies = [
  {
    industry: "Healthcare",
    strategy:
      "Local SEO, search ads and accurate, responsible information.",
  },
  {
    industry: "Education",
    strategy:
      "Campaigns timed around admissions, with quick follow-up of enquiries.",
  },
  {
    industry: "Real estate",
    strategy:
      "Targeted ads and lead qualification to focus on serious buyers.",
  },
  {
    industry: "Fashion and chikankari",
    strategy:
      "Strong product photography, Meta Ads and an easy ordering process.",
  },
  {
    industry: "Hotels and restaurants",
    strategy:
      "A well-kept map listing, photos, reviews and seasonal offers.",
  },
  {
    industry: "Manufacturers and B2B firms",
    strategy:
      "SEO for product searches and LinkedIn outreach.",
  },
];

const budgetPoints = [
  "Deliverables",
  "Advertising budget",
  "Management fee",
  "Design and content charges",
  "Reporting",
  "Contract period",
  "Ownership",
];

const faqs = [
  {
    question: "Which is the best digital marketing agency in Lucknow?",
    answer:
      "It depends on your goals and budget. Compare experience, transparency, reporting and written proposals.",
  },
  {
    question: "What services should an agency offer?",
    answer:
      "Commonly SEO, local SEO, paid ads, social media advertising and reporting.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Paid ads can bring traffic quickly. SEO usually takes several months.",
  },
  {
    question: "Can an agency guarantee sales or rankings?",
    answer:
      "No. Be cautious of any such guarantee.",
  },
  {
    question: "Is digital marketing useful for small businesses?",
    answer:
      "Yes. You can start with a modest, focused budget.",
  },
  {
    question: "Is the ad budget included in the agency fee?",
    answer:
      "Often not. Ask for both amounts separately in writing.",
  },
  {
    question: "Does Zentrix Infotech also build websites?",
    answer:
      "Yes. We offer web design and development.",
  },
  {
    question: "Does Zentrix Infotech have a Lucknow office?",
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
              Best Digital Marketing Agency in Lucknow: How to Choose the Right
              Partner
            </h2>

            <p>
              Search for the best digital marketing agency in Lucknow and you
              will find many companies making similar promises: more leads,
              higher rankings and rapid growth. For a business owner, telling
              them apart is difficult. The wrong choice can cost money and
              months of time. The right one can become a dependable part of how
              you win customers.
            </p>

            <p>
              The truth is that no single agency is best for everyone. A
              hospital, a chikankari exporter and a new cafe have different
              customers, budgets and goals. The best agency for you is one that
              understands your business, explains its work clearly, measures
              what matters and stays accountable.
            </p>

            <p>
              This guide shows you how to judge that. It also explains what
              Zentrix Infotech offers, so you can assess us by the same
              standards. We serve businesses in Lucknow and across Uttar
              Pradesh, with offices in Moradabad and Ghaziabad.
            </p>

            <p>
              <Link
                href="/contact-us"
                className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Get a Free Digital Marketing Consultation
              </Link>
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
              What Makes a Digital Marketing Agency the Best Choice?
            </h3>

            <p>
              A large follower count or an attractive office does not tell you
              what an agency will do for your business. Look for these
              qualities instead.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {agencyQualities.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.description}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Warning Signs to Watch For
            </h3>

            <p>Be careful if an agency:</p>

            <ul className="ml-4 list-disc space-y-2">
              {warningSigns.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              10 Questions to Ask Before You Hire
            </h3>

            <p>
              Take this list to every agency you meet, including us.
            </p>

            <ol className="ml-4 list-decimal space-y-2">
              {hiringQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>

            <p>
              Good answers are specific and easy to understand. Ask for them in
              writing.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How Zentrix Infotech Can Help
            </h3>

            <p>
              Zentrix Infotech is an IT company providing digital marketing
              along with web development, UI/UX design, mobile apps, software
              development and cloud solutions. Our digital marketing services
              include the following.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {marketingServices.map((service) => (
                <li key={service.title}>
                  <strong>{service.title}:</strong> {service.description}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Marketing and Website Development Should Work Together
            </h3>

            <p>
              Imagine a well-written advertisement that brings a visitor to a
              page that loads slowly, hides the phone number and has a
              confusing form. The money spent on that click is wasted.
            </p>

            <p>
              Because Zentrix Infotech also designs and develops websites, we
              can look at the whole journey: the advertisement, the landing
              page, the enquiry form and the checkout. Improving these together
              can help more visitors take action. It also means fewer delays
              between a marketing team and a separate developer.
            </p>

            <p>
              Before spending heavily on promotion, make sure your website:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {websiteChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What a Sensible First 90 Days Can Look Like
            </h3>

            <p>
              The exact timeline depends on your business, but this is a
              practical way to begin.
            </p>

            <ol className="ml-4 list-decimal space-y-2">
              {first90Days.map((phase) => (
                <li key={phase.period}>
                  <strong>{phase.period}: {phase.title}.</strong>{" "}
                  {phase.description}
                </li>
              ))}
            </ol>

            <p>
              Paid campaigns can show early signals within this period. SEO
              often needs longer. Treat the first three months as the base for
              later growth, not as the finish line.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Digital Marketing for Different Lucknow Businesses
            </h3>

            <p>A useful strategy reflects how people actually buy.</p>

            <ul className="ml-4 list-disc space-y-2">
              {industryStrategies.map((item) => (
                <li key={item.industry}>
                  <strong>{item.industry}:</strong> {item.strategy}
                </li>
              ))}
            </ul>

            <p>
              Whether your customers are in Gomti Nagar, Hazratganj, Alambagh
              or outside the city, the message and targeting should match them.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How Much Should You Budget?
            </h3>

            <p>
              Charges vary with the services chosen, competition, target area,
              amount of content and number of platforms. Be cautious about
              choosing only the cheapest quote. A low fee may include very
              little actual work.
            </p>

            <p>Compare proposals on the same points:</p>

            <ul className="ml-4 list-disc space-y-2">
              {budgetPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <p>
              If your budget is limited, do one or two channels properly instead
              of doing six poorly.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Make Your Choice with Confidence
            </h3>

            <p>
              The best digital marketing agency in Lucknow for your business is
              the one that can explain what it will do, why it will do it and
              how you will both judge the result. Ask direct questions, compare
              written proposals and look beyond big promises.
            </p>

            <p>
              Start the conversation with Zentrix Infotech. Bring us your goals
              and our list of 10 questions. Call{" "}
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
              currentSlug="/best-digital-marketing-agency-in-lucknow"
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