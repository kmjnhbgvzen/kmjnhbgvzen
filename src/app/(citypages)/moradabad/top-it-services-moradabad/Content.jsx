import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const meaning = [
  "The result works for your business, not just in a demo",
  "The process is clear, so you always know what is happening",
  "Problems are raised early and handled honestly",
  "The work can be maintained, updated and understood by others",
  "The provider remains reachable after launch",
];

const standards = [
  {
    title: "Web Development",
    points: [
      "Pages load quickly, including on mobile data",
      "The site works properly on phones, tablets and desktops",
      "Contact, call and WhatsApp options are easy to find on every page",
      "Forms deliver enquiries reliably and are protected from spam",
      "You can update content without calling a developer for every change",
      "The structure supports search engines from day one",
      "Security basics such as updates, backups and secure logins are in place",
    ],
    ask: "live websites similar to your needs, opened on your own phone.",
  },
  {
    title: "UI/UX Design",
    points: [
      "Visitors understand what you offer within seconds",
      "Navigation is simple, and important pages are never buried",
      "Text is readable, and buttons are easy to tap",
      "Design supports your brand without slowing the page",
      "Layouts guide visitors toward one clear action, such as calling, booking or ordering",
    ],
    ask: "layouts or prototypes before development begins, and a chance to give feedback.",
  },
  {
    title: "Mobile App Development",
    points: [
      "A clear reason for the app to exist, beyond having one",
      "Smooth performance on both iOS and Android where both are needed",
      "Simple screens that a first-time user can follow",
      "Careful handling of user data",
      "A realistic plan for updates after launch",
    ],
    ask: "a frank discussion about whether an app or a mobile-friendly website suits you better right now.",
  },
  {
    title: "Software Development",
    points: [
      "The software follows how your team actually works, not a generic template",
      "Requirements are written down and agreed before building starts",
      "Work is delivered in stages, so you can test early",
      "Data is secured, and access is controlled by role",
      "Documentation and handover are provided, so the system is not a black box",
      "Ownership of code and data is clear",
    ],
    ask: "a written scope and a sample of how progress is shared.",
  },
  {
    title: "Cloud Solutions",
    points: [
      "Hosting that stays available during busy periods",
      "Regular, tested backups",
      "A clear plan for what happens if something fails",
      "Safe, planned migration with minimal downtime",
      "Access controls that protect your accounts",
    ],
    ask: "how backups work and who holds the hosting accounts.",
  },
  {
    title: "Digital Marketing",
    points: [
      "Campaigns tied to your real goals, such as enquiries, bookings or footfall",
      "Honest reporting that shows what is and is not working",
      "Search and social activity supported by a website built to convert",
      "No guaranteed rankings or invented results",
      "Regular reviews, with adjustments based on data",
    ],
    ask: "examples of reporting and how success will be measured.",
  },
];

const weekPlan = [
  { label: "Day 1: Check the basics.", text: "Visit the company's website on your phone. Is it fast, clear and easy to navigate? A provider's own site often reflects its standards." },
  { label: "Day 2: Review the portfolio.", text: "Open several live projects. Check speed, mobile layout and whether contact options are easy to find." },
  { label: "Day 3: Read client feedback.", text: "Look for specifics, such as what changed for the client, rather than general praise." },
  { label: "Day 4: Make contact.", text: "Call or message with a short description of your need. Notice how quickly and clearly they respond and whether they ask thoughtful questions." },
  { label: "Day 5: Compare written scopes.", text: "Ask for a proposal. Check whether deliverables, timeline and terms are clear." },
  { label: "Day 6: Ask about ownership and support.", text: "Who owns the domain, hosting, code and content? What happens after launch?" },
  { label: "Day 7: Decide on a small first step.", text: "If you are still unsure, begin with a smaller phase, such as an audit or a landing page, before committing to a large project." },
];

const verifyItems = [
  "A 4.7/5 client rating, 250+ projects and 270+ clients listed on our site",
  "A Moradabad office at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001, and a Ghaziabad office",
  "Portfolio projects including The Buyzaar Mart, HerbsFox, PS Decor, Vasterior, Alluring Glimpses and Kamla Devi Group of Institutions",
  "Client feedback from Jigyasa Hospital, Ahlawat Pharmacy, Kairvi Fort Resort, Park Square, Hawk Eye Shooting Institute, Jai Balaji Bath and Tiles and others",
  "Direct phone and WhatsApp contact at +91 72488 00839 and +91 63970 36898",
];

const noPromises = [
  { label: "A guaranteed Google ranking.", text: "Search results depend on many factors outside any company's control." },
  { label: "A fixed sales or lead figure.", text: "Results depend on your market, offer and competition." },
  { label: "A very fast delivery with no scope discussion.", text: "Good work needs understanding first." },
  { label: "A rock-bottom price with no clarity on what is included.", text: "Low prices can hide extra costs." },
  { label: "Everything for everyone.", text: "A good provider says what you do not need yet." },
];

const steps = [
  { label: "Step 1: Conversation.", text: "You explain your goals, and we ask questions." },
  { label: "Step 2: Recommendation.", text: "We suggest what fits, including what can wait." },
  { label: "Step 3: Written scope.", text: "Deliverables, timeline and terms are agreed in writing." },
  { label: "Step 4: Design and build.", text: "We create, test and share progress regularly." },
  { label: "Step 5: Launch.", text: "We deploy, check everything and brief your team." },
  { label: "Step 6: Support and growth.", text: "We stay available for maintenance, improvements and marketing support." },
];

const faqs = [
  { q: "What are top IT services?", a: "Services that deliver working results, communicate clearly, and stay supported after launch, across web, software, apps, cloud and marketing." },
  { q: "Is Zentrix Infotech the top IT company in Moradabad?", a: "We let our work speak. Review our portfolio, client feedback and 4.7/5 rating, then compare us with others." },
  { q: "Which IT services do you offer?", a: "Web development, UI/UX design, mobile apps, software development, cloud solutions and digital marketing." },
  { q: "How can I verify an IT provider?", a: "Open their live projects on your phone, read client feedback, compare written scopes, and ask about ownership and support." },
  { q: "Do you guarantee Google rankings?", a: "No. No honest provider can. We focus on solid SEO foundations and clear reporting." },
  { q: "Can small businesses work with you?", a: "Yes. We can suggest a lean first phase and grow with you step by step." },
  { q: "Where is your office?", a: "12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001. A Ghaziabad office is also listed." },
  { q: "Do you offer support after launch?", a: "Yes. Ask us about maintenance and support options for your project." },
  { q: "How long does a project take?", a: "It depends on size and features. We confirm the timeline in a written proposal." },
  { q: "How do I contact Zentrix Infotech?", a: "Call +91 72488 00839, WhatsApp +91 63970 36898, or email info@zentrixinfotech.com." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Top IT Services in Moradabad: What Quality Looks Like and How to
              Check It
            </h1>

            <p>
              When people search for top IT services in Moradabad, they are
              usually trying to avoid a bad experience: a website that never
              launches, software that does not fit, an app nobody uses, or a
              campaign that spends money and brings nothing back. Ranking lists
              and bold claims do not protect you from that. Knowing what good
              work actually looks like does.
            </p>

            <p>
              This page takes a practical approach. Instead of asking you to
              accept that any company is the top choice, it describes what
              top-quality delivery looks like for each major IT service, gives
              you a simple way to verify a provider in about a week, and
              explains what realistic expectations should be. It also shows what
              Zentrix Infotech can demonstrate from our office in Buddhi Vihar,
              Moradabad, so you can compare us fairly.
            </p>

            <h3 className={h3Class}>What &quot;Top&quot; Should Mean</h3>

            <p>
              A top IT service is not defined by a logo, a slogan or the size of
              an office. It is defined by outcomes and behaviour:
            </p>

            <ul className={ulClass}>
              {meaning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Keep these five points in mind as you read the service-by-service
              standards below.
            </p>

            <h3 className={h3Class}>Top-Quality Standards for Each IT Service</h3>

            <p>
              Zentrix Infotech offers six core services. For each, here is what
              high-quality delivery should look like, so you can hold any
              provider, including us, to the same standard.
            </p>

            {standards.map((item) => (
              <div key={item.title} className="space-y-3">
                <h4 className={h4Class}>{item.title}</h4>
                <p>
                  <strong>What top-quality looks like:</strong>
                </p>
                <ul className={ulClass}>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p>
                  <strong>Ask to see:</strong> {item.ask}
                </p>
              </div>
            ))}

            <h3 className={h3Class}>A One-Week Plan to Verify Any IT Provider</h3>

            <p>
              You can learn a lot about a provider in a few days without
              spending anything. Try this with two or three companies, including
              us.
            </p>

            <ul className={ulClass}>
              {weekPlan.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>What Zentrix Infotech Can Show You</h3>

            <p>You can verify the following on our homepage and portfolio:</p>

            <ul className={ulClass}>
              {verifyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              For example, Dr. C.P. Singh of Jigyasa Hospital describes a clean,
              professional site with easy appointment booking and a consistent
              rise in patient enquiries through Google and social media.
              Southern Palate shared that their spice e-commerce site is easy for
              customers to browse and order. These are clients&apos; own words
              as published on our site.
            </p>

            <p>
              Open the live work and judge it yourself. If you want to speak to
              a past client, ask us, and we will discuss what is possible.
            </p>

            <h3 className={h3Class}>
              Realistic Expectations: What No Provider Should Promise
            </h3>

            <p>Be cautious of any provider that promises:</p>

            <ul className={ulClass}>
              {noPromises.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>Honest limits are a sign of experience, not weakness.</p>

            <h3 className={h3Class}>Which Moradabad Businesses Benefit Most</h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses</strong> benefit
                from catalogue websites, enquiry forms and search visibility.
                Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                covers this in detail.
              </li>
              <li>
                <strong>Manufacturers and traders</strong> benefit from
                software that tracks orders, stock and payments, along with a
                credible web presence.
              </li>
              <li>
                <strong>Hospitals, clinics and pharmacies</strong> benefit from
                appointment-friendly websites and local visibility.
              </li>
              <li>
                <strong>Schools and colleges</strong> benefit from clear,
                easy-to-update information websites.
              </li>
              <li>
                <strong>Retail and local services</strong> benefit from fast
                mobile pages, online ordering and local search presence.
              </li>
              <li>
                <strong>Startups</strong> benefit from a lean first version that
                can grow with the business.
              </li>
            </ul>

            <h3 className={h3Class}>How a Project with Zentrix Infotech Works</h3>

            <ul className={ulClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Start with a Conversation</h3>

            <p>
              If you want IT services you can verify before you trust, start by
              talking to us and comparing us with others. Call{" "}
              <a href="tel:+917248800839" className={linkClass}>
                +91 72488 00839
              </a>
              , WhatsApp{" "}
              <a
                href="https://wa.me/916397036898"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                +91 63970 36898
              </a>
              , or email{" "}
              <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                info@zentrixinfotech.com
              </a>
              . Tell us your goal, and we will suggest a practical next step.
            </p>

            <h3 className={h3Class}>Frequently Asked Questions</h3>

            <div className="mt-6 space-y-6">
              {faqs.map((faq, index) => (
                <div key={faq.q}>
                  <h4 className="mb-3 font-semibold text-gray-900">
                    {index + 1}. {faq.q}
                  </h4>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/top-it-services-in-moradabad"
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