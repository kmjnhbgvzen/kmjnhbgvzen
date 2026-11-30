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
      name: "Which platform is best for my business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your customers. Start with one where they are active.",
      },
    },
    {
      "@type": "Question",
      name: "How often should I post?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Post as often as you can maintain quality. A few times weekly is a practical start.",
      },
    },
    {
      "@type": "Question",
      name: "Are paid ads necessary?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not always, but they help you reach chosen audiences faster.",
      },
    },
    {
      "@type": "Question",
      name: "How soon will I see results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ads can show early activity quickly. Building an organic audience takes longer.",
      },
    },
    {
      "@type": "Question",
      name: "Can you guarantee followers or sales?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Results depend on many factors.",
      },
    },
    {
      "@type": "Question",
      name: "Do you manage LinkedIn advertising?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, including sponsored content and lead generation forms.",
      },
    },
    {
      "@type": "Question",
      name: "How much does social media marketing cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on scope and ad budget. Ask us for a quotation.",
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

const socialBenefits = [
  "Get discovered by people who have not heard of you.",
  "Show your work through photos, videos and behind-the-scenes moments.",
  "Build trust by answering questions openly and sharing genuine customer experiences.",
  "Stay remembered between purchases and during festival seasons.",
  "Start conversations through comments, direct messages and WhatsApp.",
  "Promote offers to chosen locations and audiences with paid advertisements.",
];

const platformTable = [
  {
    platform: "Instagram",
    suits: "Fashion, food, salons, decor, travel",
    content: "Reels, product photos, stories",
  },
  {
    platform: "Facebook",
    suits: "Local shops, events, education, real estate",
    content: "Offers, updates, albums, lead ads",
  },
  {
    platform: "LinkedIn",
    suits: "IT firms, consultants, manufacturers, B2B services",
    content: "Expert posts, case discussions, company news",
  },
];

const socialServices = [
  {
    title: "Facebook and Instagram Ads",
    description:
      "Our Meta Ads work includes audience targeting, creative design, A/B testing and retargeting.",
    extra:
      "Audience targeting helps show your message to people in chosen locations and relevant audience groups. Creative design prepares images and layouts suited to your offer. A/B testing compares versions to learn which performs better. Retargeting reaches people who have already visited or interacted with your business.",
  },
  {
    title: "LinkedIn Advertising",
    description:
      "For business-to-business marketing, we offer sponsored content, message ads, lead generation forms and account targeting. These help you reach people by company, industry or job role.",
  },
  {
    title: "Performance Tracking and Reporting",
    description:
      "We provide performance tracking, ROI analysis, dashboards and monthly reports. You can see which campaigns are producing enquiries and which need to change.",
  },
  {
    title: "Website and Landing Page Support",
    description:
      "A social advertisement often sends people to a web page. Because we also design and develop websites, we can help make that page quick, clear and easy to use on a phone.",
  },
];

const contentTypes = [
  {
    title: "Helpful content",
    description:
      "Answer common questions: how to wash chikankari, what to check before choosing a school or how to prepare for a salon treatment.",
  },
  {
    title: "Product or service content",
    description:
      "Show features, sizes, prices where possible, and how to order.",
  },
  {
    title: "People and process",
    description:
      "Introduce your team, your craft and your workplace.",
  },
  {
    title: "Proof",
    description:
      "Share real reviews, completed work and customer photos, with permission.",
  },
  {
    title: "Offers and events",
    description:
      "Announce launches, festive collections and limited periods honestly.",
  },
];

const sampleWeek = [
  {
    day: "Monday",
    post: "A short video showing the detail of one fabric.",
  },
  {
    day: "Wednesday",
    post: "Three ways to style a single kurta.",
  },
  {
    day: "Friday",
    post: "New arrivals with sizes and ordering information.",
  },
  {
    day: "Sunday",
    post:
      "A customer photo shared with permission, or a look inside the workshop.",
  },
  {
    day: "Daily, as available",
    post: "Stories with stock updates and quick replies to messages.",
  },
];

const metrics = [
  {
    goal: "Awareness",
    measures: "Reach and video views.",
  },
  {
    goal: "Interest",
    measures: "Saves, shares, comments and profile visits.",
  },
  {
    goal: "Enquiries",
    measures: "Messages, calls, form submissions and cost per enquiry.",
  },
  {
    goal: "Sales",
    measures: "Orders, bookings and cost per customer.",
  },
];

const mistakes = [
  "Buying followers, likes or comments.",
  "Using photos or music you do not have permission to use.",
  "Posting customer pictures or details without consent.",
  "Making claims you cannot prove.",
  "Ignoring messages and complaints.",
  "Boosting posts without a clear goal.",
  "Sharing account passwords carelessly. Use proper account access and two-step verification.",
];

const workingProcess = [
  {
    title: "Understand",
    description:
      "We discuss your business, customers, goals and budget.",
  },
  {
    title: "Review",
    description:
      "We look at your existing pages, website and past campaigns.",
  },
  {
    title: "Plan",
    description:
      "We agree on platforms, audiences, offers, creative needs and measures.",
  },
  {
    title: "Launch",
    description:
      "We set up tracking and publish the agreed campaigns.",
  },
  {
    title: "Improve",
    description:
      "We test, review results and adjust.",
  },
];

const faqs = [
  {
    question: "Which platform is best for my business?",
    answer:
      "It depends on your customers. Start with one where they are active.",
  },
  {
    question: "How often should I post?",
    answer:
      "Post as often as you can maintain quality. A few times weekly is a practical start.",
  },
  {
    question: "Are paid ads necessary?",
    answer:
      "Not always, but they help you reach chosen audiences faster.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Ads can show early activity quickly. Building an organic audience takes longer.",
  },
  {
    question: "Can you guarantee followers or sales?",
    answer:
      "No. Results depend on many factors.",
  },
  {
    question: "Do you manage LinkedIn advertising?",
    answer:
      "Yes, including sponsored content and lead generation forms.",
  },
  {
    question: "How much does social media marketing cost?",
    answer:
      "It depends on scope and ad budget. Ask us for a quotation.",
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
              Social Media Marketing in Lucknow: Turn Followers into Customers
            </h2>

            <p>
              Someone scrolls past a photo of a freshly embroidered chikankari
              kurta, a reel from a new cafe in Gomti Nagar or an admission
              update from a coaching institute. They pause, tap and send a
              message. That small moment is where social media marketing can
              turn attention into business.
            </p>

            <p>
              Yet many pages in Lucknow follow the same pattern: a burst of
              festival greetings, a few discount posters and then weeks of
              silence. Posting is not the same as marketing. Good social media
              work has a clear audience, useful content, a plan and a way to
              measure what happens next.
            </p>

            <p>
              Zentrix Infotech helps businesses in Lucknow with social media
              marketing, including Facebook, Instagram and LinkedIn advertising.
              We serve Lucknow from our offices in Moradabad and Ghaziabad.
              This guide explains how to use social media well and how we can
              support you.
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
              Why Social Media Matters for Lucknow Businesses
            </h3>

            <p>
              Social platforms are where many people discover places to eat,
              clothes to buy, events to attend and services to try. For a local
              business, they can help you:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {socialBenefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Social media works best alongside your website, your Google
              listing and good service. A popular reel cannot repair an
              unanswered phone or a late delivery.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Choosing the Right Platform
            </h3>

            <p>
              You do not need to be everywhere. Choose according to who your
              buyers are and how they decide.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Platform
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Often suits
                    </th>
                    <th className="px-3 py-3 font-semibold text-gray-900">
                      Useful content
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {platformTable.map((row) => (
                    <tr key={row.platform} className="border-b border-gray-100">
                      <td className="px-3 py-3">{row.platform}</td>
                      <td className="px-3 py-3">{row.suits}</td>
                      <td className="px-3 py-3">{row.content}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              These are general starting points. Your own customers’ behaviour
              matters more than any table. One platform managed well is usually
              better than three neglected ones.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Social Media Advertising Services
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {socialServices.map((service) => (
                <li key={service.title}>
                  <strong>{service.title}:</strong> {service.description}
                  {service.extra ? <p className="mt-2">{service.extra}</p> : null}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What to Post: Five Content Types That Work Together
            </h3>

            <p>A healthy page does not sell in every post. Mix these five.</p>

            <ul className="ml-4 list-disc space-y-2">
              {contentTypes.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}.</strong> {item.description}
                </li>
              ))}
            </ul>

            <p>
              Use language your customers use. Many Lucknow audiences respond
              comfortably to Hindi, English or a natural mix of both. Test and
              see.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              A Sample Week of Posts
            </h3>

            <p>
              This example is for a clothing boutique. Adjust it to your
              business and the time you really have.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {sampleWeek.map((item) => (
                <li key={item.day}>
                  <strong>{item.day}:</strong> {item.post}
                </li>
              ))}
            </ul>

            <p>
              Consistency matters more than volume. Four good posts every week
              are easier to sustain than a post every few hours for one week.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Plan Around the Lucknow Calendar
            </h3>

            <p>
              Timing can make content more relevant. Prepare early for Eid,
              Diwali, Navratri, the wedding season, admission season, summer
              and winter shopping, and local events such as exhibitions and
              fairs.
            </p>

            <p>
              Avoid posting only greetings. Connect the occasion to something
              helpful: delivery cut-off dates, gift ideas, booking slots or
              care advice.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Organic Posts and Paid Ads: What Is the Difference?
            </h3>

            <p>
              Organic content is what you post without paying for distribution.
              It builds your identity and gives visitors a reason to trust you,
              but its reach is limited and unpredictable.
            </p>

            <p>
              Paid advertising lets you pay to reach chosen audiences. It can
              bring attention sooner, but it stops when the budget stops, and
              weak offers remain weak even with money behind them.
            </p>

            <p>
              Most businesses benefit from both. Use organic posts to learn what
              people care about, then put advertising behind a clear message
              that already makes sense.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Measure What Matters
            </h3>

            <p>
              Follower numbers are easy to see but can mislead. Match your
              measures to your goal.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              {metrics.map((item) => (
                <li key={item.goal}>
                  <strong>{item.goal}:</strong> {item.measures}
                </li>
              ))}
            </ul>

            <p>
              Ask new customers how they found you. Some will see a post today
              and walk into your shop next month, so online figures may not show
              the whole story.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Mistakes to Avoid
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              {mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Paid partnerships with creators should be clearly disclosed to the
              audience. If your field is regulated, such as health, finance or
              real estate, check the advertising rules that apply.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Working Process
            </h3>

            <ol className="ml-4 list-decimal space-y-2">
              {workingProcess.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}.</strong> {step.description}
                </li>
              ))}
            </ol>

            <p>
              You can help by sharing genuine photos, approving content on time
              and replying quickly to new leads.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Affects the Cost?
            </h3>

            <p>
              Cost depends on the platforms, the amount of creative work, video
              needs, campaign goals, target area and advertising budget. Ask for
              the money paid to platforms and the service fee to be shown
              separately. Confirm who owns your pages, advertising account and
              creative files.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Start Your Social Media Plan
            </h3>

            <p>
              Whether you sell sweets in Chowk, run a studio in Aliganj or
              supply industrial products from Chinhat, social media can help the
              right people notice you. Results depend on your offer, content,
              budget and follow-up, so no one can honestly guarantee that a post
              will go viral or produce a fixed number of sales.
            </p>

            <p>
              Talk to Zentrix Infotech about your goals. Call{" "}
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
                Get a Free Social Media Consultation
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
              currentSlug="/social-media-marketing-in-lucknow"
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