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
      name: "Where can I check reviews of a digital marketing company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check Google, business directories, social pages and direct client references.",
      },
    },
    {
      "@type": "Question",
      name: "Are five-star ratings enough?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Read the details, dates and company replies.",
      },
    },
    {
      "@type": "Question",
      name: "How can I spot fake reviews?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Watch for repeated wording, sudden bursts and vague praise.",
      },
    },
    {
      "@type": "Question",
      name: "Is one bad review a reason to reject a company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not necessarily. Look for patterns and how it responded.",
      },
    },
    {
      "@type": "Question",
      name: "Can a company pay customers for reviews on Google?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Google does not allow incentivised reviews.",
      },
    },
    {
      "@type": "Question",
      name: "Should I ask for client references?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, especially before a long or costly contract.",
      },
    },
    {
      "@type": "Question",
      name: "How can I share feedback about Zentrix Infotech?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Email your honest experience to info@zentrixinfotech.com.",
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

const reviewSources = [
  {
    source: "Google Business Profile",
    tellsYou: "Recent public ratings, comments and company replies",
    caution: "Very short reviews with no detail",
  },
  {
    source: "Business directories such as Clutch or Justdial",
    tellsYou: "Services listed and client feedback",
    caution: "Paid placement and profiles with few reviews",
  },
  {
    source: "Social media pages",
    tellsYou: "Comments and how the company responds",
    caution: "Comments can be hidden or deleted",
  },
  {
    source: "Testimonials on the company website",
    tellsYou: "The kind of clients it highlights",
    caution: "The company chooses what to show",
  },
  {
    source: "Direct references",
    tellsYou: "Detailed, two-way answers",
    caution: "References are usually chosen by the company",
  },
  {
    source: "Your business network",
    tellsYou: "Honest experience from people you trust",
    caution: "One experience may not be typical",
  },
];

const usefulReviewDetails = [
  "The type of business or service involved",
  "The problem the client wanted to solve",
  "What the company actually did",
  "How long the work lasted",
  "How communication and reporting went",
  "A specific result or a specific difficulty",
  "A balanced view, including something that could improve",
];

const warningSigns = [
  "Many reviews posted within a few days, after a long silence",
  "Nearly identical wording across different reviewers",
  "Praise full of keywords but empty of real detail",
  "Reviewers who appear to be staff or relatives",
  "Only perfect ratings and generic comments",
  "Claims of dramatic results with no context",
  "Testimonials that use stock photos or unnamed people",
];

const referenceQuestions = [
  "What did you hire the company to do?",
  "How long did you work together?",
  "Who handled your account, and how quickly did they respond?",
  "Were reports easy to understand?",
  "Did enquiries or sales change, and how did you measure that?",
  "Were there extra charges you did not expect?",
  "What went wrong, if anything, and how was it fixed?",
  "Do you control your own accounts and data?",
  "Would you hire them again?",
];

const companyQuestions = [
  "Can you show work relevant to my kind of business?",
  "What was your exact role in that work?",
  "Which results can you show, over what period?",
  "What will you do in the first month?",
  "What are the management fee and advertising budget, separately?",
  "Who owns the accounts and content?",
  "How can either side end the agreement?",
];

const comparisonPoints = [
  "Relevance of past work",
  "Detail and consistency of reviews",
  "Clarity of the proposal",
  "Quality of communication so far",
  "Transparency about pricing",
  "Account ownership and exit terms",
];

const zentrixServices = [
  "Search engine optimisation",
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
    question: "Where can I check reviews of a digital marketing company?",
    answer:
      "Check Google, business directories, social pages and direct client references.",
  },
  {
    question: "Are five-star ratings enough?",
    answer:
      "No. Read the details, dates and company replies.",
  },
  {
    question: "How can I spot fake reviews?",
    answer:
      "Watch for repeated wording, sudden bursts and vague praise.",
  },
  {
    question: "Is one bad review a reason to reject a company?",
    answer:
      "Not necessarily. Look for patterns and how it responded.",
  },
  {
    question: "Can a company pay customers for reviews on Google?",
    answer:
      "No. Google does not allow incentivised reviews.",
  },
  {
    question: "Should I ask for client references?",
    answer:
      "Yes, especially before a long or costly contract.",
  },
  {
    question: "How can I share feedback about Zentrix Infotech?",
    answer:
      "Email your honest experience to info@zentrixinfotech.com.",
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
              Digital Marketing Company Lucknow Reviews: How to Judge Them
              Before You Hire
            </h2>

            <p>
              Before choosing a restaurant, many of us check reviews. Hiring a
              digital marketing company deserves even more care, because you are
              trusting it with your money, your brand and sometimes your
              customer data.
            </p>

            <p>
              Yet reviews can be hard to read. A page full of five-star ratings
              may say very little. One angry comment may tell only half the
              story. The useful skill is not finding the highest score but
              understanding what the feedback really shows.
            </p>

            <p>
              This guide explains how to read reviews of digital marketing
              companies in Lucknow, how to check them and what to ask next. It
              is published by Zentrix Infotech, which offers digital marketing
              services, so please apply the same tests to us. We serve Lucknow
              businesses from our offices in Moradabad and Ghaziabad.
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
              Why Reviews Matter, and Where They Fall Short
            </h3>

            <p>
              Good reviews can reveal how a company behaves after the contract
              is signed. Does it answer calls? Does it explain reports? Does it
              meet deadlines? Does it admit mistakes? These things rarely appear
              in a sales presentation.
            </p>

            <p>
              Reviews also have limits. A client with a large budget in one
              industry may have a very different experience from a small shop in
              another. Some happy clients never write anything. Some reviews are
              old, and teams change. Treat reviews as one piece of evidence,
              together with relevant work, references and a clear written
              proposal.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Where to Look for Reviews
            </h3>

            <p>Do not rely on a single place.</p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Source
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      What it can tell you
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Be careful about
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reviewSources.map((row) => (
                    <tr key={row.source} className="border-b border-gray-100">
                      <td className="px-3 py-3">{row.source}</td>
                      <td className="px-3 py-3">{row.tellsYou}</td>
                      <td className="px-3 py-3">{row.caution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              A company’s own website testimonials can be useful, but they carry
              more weight when you can confirm that the business and the person
              exist.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Signs of a Useful Review
            </h3>

            <p>A helpful review usually includes some of these details:</p>

            <ul className="ml-4 list-disc space-y-2">
              {usefulReviewDetails.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Compare two examples of style. &ldquo;Great service, highly
              recommended&rdquo; is pleasant but tells you little. A comment
              that explains which service was used, how often reports arrived
              and how a problem was handled helps you picture working together.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Warning Signs in Reviews
            </h3>

            <p>
              None of these proves a review is false, but several together
              deserve caution.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {warningSigns.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Be equally thoughtful about negative reviews. Check whether the
              reviewer describes real work, whether the same complaint appears
              more than once and how the company replied.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How the Company Replies Matters
            </h3>

            <p>
              Every business can face an unhappy customer. A good reply is
              polite, addresses the point, protects private details and offers a
              way to resolve the matter. A reply that insults the reviewer or
              reveals their information is a serious concern. Silence on
              repeated complaints is also worth asking about.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Be Wary of Bought or Rewarded Reviews
            </h3>

            <p>
              Google’s content policy for Maps says reviews should reflect a
              genuine experience. It does not allow paid or incentivised
              reviews. It also tells businesses not to discourage negative
              reviews or ask only happy customers for positive ones.
            </p>

            <p>
              This matters when you hire. An agency that offers to supply fake
              five-star reviews for your business is offering something that can
              get reviews removed and harm your profile and reputation. A
              responsible agency helps you ask real customers for honest
              feedback and respond well to it.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Questions to Ask a Client Reference
            </h3>

            <p>
              If a company arranges a reference, a ten-minute call can be very
              informative.
            </p>

            <ol className="ml-4 list-decimal space-y-2">
              {referenceQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Questions to Ask the Company
            </h3>

            <ol className="ml-4 list-decimal space-y-2">
              {companyQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>

            <p>
              Honest companies may not be able to share every figure because of
              client confidentiality. They should still be able to explain their
              method clearly.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              A Simple Way to Compare Companies
            </h3>

            <p>
              Shortlist three companies. Give each a score from 1 to 5 on these
              points:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {comparisonPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <p>
              Write one line explaining each score. The notes often matter more
              than the total, and they stop one polished meeting from deciding
              everything.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Zentrix Infotech Offers
            </h3>

            <p>Our digital marketing services include:</p>

            <ul className="ml-4 list-disc space-y-2">
              {zentrixServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            <p>
              If you are considering us, ask for relevant examples of work, a
              written scope, separate figures for fees and advertising, and
              ownership terms. Judge us by the answers.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Have You Worked with Us?
            </h3>

            <p>
              If you are a Zentrix Infotech client, we welcome your honest
              feedback, whether it is praise or something we should improve.
              Write to{" "}
              <a
                href="mailto:info@zentrixinfotech.com"
                className="text-blue-600 hover:underline"
              >
                info@zentrixinfotech.com
              </a>
              . We do not want rewarded or scripted reviews; your own words
              about your real experience are what help the next business decide.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Make a Well-Informed Choice
            </h3>

            <p>
              Reviews can narrow your list, but they should not make the
              decision alone. Read for detail, check more than one source, speak
              to references and get the plan in writing. No review and no agency
              can promise that your results will match someone else’s.
            </p>

            <p>
              Have questions for us? Call{" "}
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
              currentSlug="/digital-marketing-company-lucknow-reviews"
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