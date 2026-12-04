import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const cellClass = "border border-gray-200 px-3 py-2";
const thClass = "border border-gray-200 px-3 py-2 font-semibold text-gray-900";

const costFactors = [
  { label: "Scope and size:", text: "a five-page business site and a large e-commerce store are very different projects" },
  { label: "Features:", text: "online payments, bookings, user accounts, dashboards and integrations add work" },
  { label: "Design effort:", text: "custom design takes more time than a simple, clean layout" },
  { label: "Content:", text: "writing, photography and product data can be done by you or by the provider" },
  { label: "Technology and hosting:", text: "the infrastructure your project needs to run reliably" },
  { label: "Integration with existing tools:", text: "connecting to billing, stock or CRM systems" },
  { label: "Timeline:", text: "very tight deadlines can need extra resources" },
  { label: "Ongoing support:", text: "maintenance, updates and marketing after launch" },
];

const hiddenCosts = [
  { cost: "Features not in the quote", ask: "\"Is payment, booking or search included, or extra?\"" },
  { cost: "Design revisions", ask: "\"How many rounds of feedback are included?\"" },
  { cost: "Content work", ask: "\"Who writes text and prepares images?\"" },
  { cost: "Hosting and domain", ask: "\"Who pays, who owns the account, and when does it renew?\"" },
  { cost: "Security and backups", ask: "\"Are they included, and how often are backups taken?\"" },
  { cost: "Mobile testing", ask: "\"Will the site be tested on real phones?\"" },
  { cost: "After-launch fixes", ask: "\"How long are bug fixes covered?\"" },
  { cost: "Training", ask: "\"Will my team be shown how to manage the site?\"" },
  { cost: "Ownership", ask: "\"Do I own the code, content and accounts?\"" },
  { cost: "Support", ask: "\"What happens when something breaks later?\"" },
];

const fiveWays = [
  { title: "1. Start with the problem, not the product", text: "Define what you want to achieve: more enquiries, faster order handling, fewer errors. A clear goal prevents paying for features you will never use." },
  { title: "2. Build in phases", text: "You do not need everything on day one. Launch a focused first version, learn from real use, and add features as the business grows. This spreads cost and reduces risk." },
  { title: "3. Prepare your content", text: "Gathering logos, photographs, product details and testimonials before the project starts avoids delays and extra effort." },
  { title: "4. Choose the simplest solution that works", text: "A mobile-friendly website may serve you better than an app at first. A small tool for one painful process may beat a large system. Honest advice here saves real money." },
  { title: "5. Plan for support from the start", text: "Small, regular maintenance is usually cheaper than emergency repairs after something breaks or is neglected for years." },
];

const phases = [
  { label: "Phase 1: Foundation.", text: "A clear, fast, mobile-friendly website with working contact buttons, basic SEO setup and essential security." },
  { label: "Phase 2: Visibility.", text: "Helpful content, local search improvements and simple social media or paid campaigns where they make sense." },
  { label: "Phase 3: Efficiency.", text: "A small software tool for your most time-consuming process, or online ordering if you sell products." },
  { label: "Phase 4: Growth.", text: "An app, deeper automation or larger campaigns, once earlier phases show results." },
];

const whyItems = [
  { label: "Six services under one roof.", text: "Web development, UI/UX design, mobile apps, software development, cloud solutions and digital marketing are planned together, which reduces duplicated effort." },
  { label: "Right-sized recommendations.", text: "We tell you what you need now and what can wait." },
  { label: "Written scope.", text: "Deliverables, timeline and terms are agreed before work begins, so you know what is included." },
  { label: "Plain-language communication.", text: "You always know what is happening and why." },
  { label: "Support after launch.", text: "We remain available for maintenance, improvements and marketing support." },
  { label: "Experience you can check.", text: "Our homepage shows a 4.7/5 client rating, 250+ projects and 270+ clients, with portfolio work including The Buyzaar Mart, HerbsFox, PS Decor, Vasterior, Alluring Glimpses and Kamla Devi Group of Institutions." },
];

const questions = [
  "What exactly is included, and what costs extra?",
  "Can the project be split into phases?",
  "Who owns the website, code, domain and content?",
  "What is included for security and backups?",
  "How will the project be tested on mobile phones?",
  "What support is available after launch, and how is it charged?",
  "Can I see similar projects and speak to a past client?",
];

const faqs = [
  { q: "What are affordable IT services?", a: "Right-sized services that fit your budget, with clear scope, solid quality and ongoing support, not just the lowest price." },
  { q: "Does Zentrix Infotech offer affordable IT services in Moradabad?", a: "Yes. We offer web, software, app, cloud and marketing services with written scope and phased options." },
  { q: "How much will my project cost?", a: "It depends on scope, features and timeline. We share a written quote after understanding your needs." },
  { q: "Can I start small and add features later?", a: "Yes. A phased approach lets you launch a focused first version and grow step by step." },
  { q: "Are there hidden charges?", a: "We agree scope and terms in writing, so you know what is included before work begins." },
  { q: "Is a cheap website a good idea?", a: "Not always. Low cost can mean slow pages, weak security or missing support. Compare scope, not just price." },
  { q: "Can small businesses and startups work with you?", a: "Yes. We can suggest a lean first phase and grow with you." },
  { q: "Do you offer support after launch?", a: "Yes. Ask us about maintenance and support options for your project." },
  { q: "Where is your office?", a: "12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001. A Ghaziabad office is also listed." },
  { q: "How do I contact Zentrix Infotech?", a: "Call +91 72488 00839, WhatsApp +91 63970 36898, or email info@zentrixinfotech.com." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Affordable IT Services in Moradabad: Smart Technology That Fits
              Your Budget
            </h1>

            <p>
              Every business owner in Moradabad has the same worry about
              technology: &quot;Will it cost more than it is worth?&quot; It is
              a fair concern. A cheap website that never brings an enquiry is
              expensive. A large software project that nobody uses is
              expensive. A marketing campaign that burns budget with no tracking
              is expensive. Meanwhile, a well-planned, modest investment that
              brings steady customers can be the best money you spend all year.
            </p>

            <p>
              That is the difference between cheap and affordable. Cheap is about
              the lowest number on a quote. Affordable is about getting solid
              value within a budget you are comfortable with. This page explains
              where IT costs come from, which hidden costs to watch for, how to
              keep spending sensible, what to prioritise by business type, and
              how a phased approach lets you grow without strain. It also shows
              how Zentrix Infotech works with businesses from our office in
              Buddhi Vihar, Moradabad.
            </p>

            <h3 className={h3Class}>Affordable Does Not Mean Cheap</h3>

            <p>It helps to be clear about the difference.</p>

            <ul className={ulClass}>
              <li>
                <strong>Cheap</strong> usually means the lowest price with
                unclear scope. The risks include slow pages, copied designs,
                weak security, missing features, poor support and extra charges
                later.
              </li>
              <li>
                <strong>Affordable</strong> means a fair price for a clearly
                defined scope, with work that does its job and a plan you can
                sustain. It respects your budget without cutting the things that
                matter, such as mobile performance, security, clear ownership
                and support.
              </li>
            </ul>

            <p>
              Zentrix Infotech describes its web development, software, app and
              marketing services as affordable on our website, and our approach
              is built on that principle: right-sized work, written scope and no
              surprises.
            </p>

            <h3 className={h3Class}>Where IT Costs Come From</h3>

            <p>
              Understanding what drives cost helps you control it. We do not
              publish fixed prices here, because projects differ widely, but
              these are the main factors:
            </p>

            <ul className={ulClass}>
              {costFactors.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              A good provider explains how each factor affects your quote, so you
              can decide where to spend and where to save.
            </p>

            <h3 className={h3Class}>Hidden Costs to Watch For</h3>

            <p>
              The lowest quote is not always the lowest total cost. Ask about
              these before you sign.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className={thClass}>Possible hidden cost</th>
                    <th className={thClass}>What to ask</th>
                  </tr>
                </thead>
                <tbody>
                  {hiddenCosts.map((row) => (
                    <tr key={row.cost}>
                      <td className={cellClass}>{row.cost}</td>
                      <td className={cellClass}>{row.ask}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Getting these answers in writing turns a surprise bill into a
              predictable plan.
            </p>

            <h3 className={h3Class}>Five Ways to Keep IT Costs Sensible</h3>

            {fiveWays.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>What to Prioritise by Business Type</h3>

            <p>
              Budgets are limited, so order matters. Here is a sensible starting
              point for common Moradabad businesses. Your own situation may
              differ.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses:</strong> Start with
                a professional catalogue website with clear enquiry forms. Add
                search optimisation next. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                covers this in more detail.
              </li>
              <li>
                <strong>Manufacturers and traders:</strong> Start with the
                process that wastes the most time, such as orders, stock or
                payment tracking, and digitise that first. Then improve your
                online presence for dealers.
              </li>
              <li>
                <strong>Hospitals, clinics and pharmacies:</strong> Start with a
                clean, mobile-friendly website with clear contact and
                appointment options, plus local search visibility. Ahlawat
                Pharmacy shared that people now discover them through search and
                social ads.
              </li>
              <li>
                <strong>Schools and colleges:</strong> Start with an
                easy-to-update website for admissions, notices and resources.
              </li>
              <li>
                <strong>Retail and local services:</strong> Start with a fast
                mobile site and local visibility. Add online ordering when you
                are ready. Southern Palate shared that their spice e-commerce
                site is easy for customers to browse and order.
              </li>
              <li>
                <strong>Startups:</strong> Start with a lean first version of
                your website and one core feature. Test with real customers
                before building more.
              </li>
            </ul>

            <h3 className={h3Class}>A Phased Approach That Protects Your Budget</h3>

            <ul className={ulClass}>
              {phases.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              You can pause between phases, review results and decide what is
              worth funding next. Nothing forces you to commit to the whole plan
              at once.
            </p>

            <h3 className={h3Class}>What You Get with Zentrix Infotech</h3>

            <ul className={ulClass}>
              {whyItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Client feedback speaks to value as well as quality. Jai Balaji Bath
              and Tiles shared that campaigns helped them reach new builders and
              dealers and improved their local visibility. Dr. C.P. Singh of
              Jigyasa Hospital described a clean, professional site with easy
              appointment booking and a consistent rise in patient enquiries
              through Google and social media.
            </p>

            <h3 className={h3Class}>Questions to Ask Before You Commit</h3>

            <ul className={ulClass}>
              {questions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              A provider that answers clearly and calmly is usually one that will
              treat your budget with respect.
            </p>

            <h3 className={h3Class}>Get a Clear, Fair Plan</h3>

            <p>
              If you want technology that fits your budget and does real work
              for your business, start with a conversation. Call{" "}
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
              . Share your goals and your comfortable budget range, and we will
              suggest a practical plan, including what to do first.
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
              currentSlug="/moradabad/affordable-it-services-moradabad"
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