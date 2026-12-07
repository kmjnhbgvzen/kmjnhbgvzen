import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";
const thClass = "border border-gray-200 px-3 py-2";
const tdClass = "border border-gray-200 px-3 py-2";

const factors = [
  { label: "Type of website.", text: "A simple company website costs less than an online store, which in turn costs less than a custom web application with logins and dashboards." },
  { label: "Number of pages and sections.", text: "A five-page site is far less work than a site with dozens of service, product or location pages." },
  { label: "Design approach.", text: "A fully custom design built around your brand takes more time than adapting a standard layout. Custom design usually delivers a more distinctive and trustworthy result." },
  { label: "Features and functionality.", text: "Contact forms are simple. Booking systems, payment gateways, customer accounts, search filters, multi-vendor options and live tracking all add effort." },
  { label: "Integrations.", text: "Connecting your site to payment providers, WhatsApp, CRM tools, accounting software or delivery partners requires extra development and testing." },
  { label: "Content.", text: "Writing text, preparing images and producing product listings take time. If you provide ready content, the cost is lower. If we create it, it is part of the project." },
  { label: "SEO setup.", text: "Basic structure, titles, descriptions and speed are part of good development. Deeper, ongoing SEO is a separate service." },
  { label: "Security and performance.", text: "Proper security measures, backups and speed optimization take care and expertise." },
  { label: "Timeline.", text: "Urgent projects that need faster delivery may require extra resources." },
  { label: "Support after launch.", text: "Maintenance, updates and fixes are an ongoing cost that should be planned from the start." },
];

const projectTypes = [
  { type: "Simple business website", involves: "A handful of pages, contact form, mobile layout, basic SEO", effort: "Lower" },
  { type: "Larger business or company website", involves: "More pages, portfolio, blog, stronger design and structure", effort: "Medium" },
  { type: "Export or B2B catalogue website", involves: "Product catalogues, enquiry forms, trust pages, search structure", effort: "Medium to higher" },
  { type: "E-commerce store", involves: "Products, cart, checkout, payments, orders, inventory", effort: "Higher" },
  { type: "Marketplace or multi-vendor platform", involves: "Multiple sellers, commissions, dashboards, complex rules", effort: "Much higher" },
  { type: "Custom web application", involves: "Logins, roles, workflows, reports, integrations", effort: "Highest" },
];

const oneTime = [
  "Planning and discovery",
  "Design",
  "Development",
  "Content setup",
  "Testing and launch",
];

const recurring = [
  "Domain name renewal",
  "Hosting",
  "SSL security certificate, where not included",
  "Maintenance, updates and backups",
  "Paid tools or subscriptions used by the site",
  "Ongoing SEO or marketing, if you choose it",
];

const hiddenCosts = [
  { label: "Extra charges for mobile layout.", text: "Mobile-friendly design should be standard, not an add-on." },
  { label: "Charges for every small change", text: "after launch with no clear policy." },
  { label: "Paid-only access", text: "to your own files or admin panel." },
  { label: "Template licence fees", text: "that are not mentioned upfront." },
  { label: "Content and images not included,", text: "but required to launch." },
  { label: "Limited revisions", text: "that run out before the design is right." },
  { label: "No support period,", text: "leaving you to pay for even basic fixes." },
];

const keepCosts = [
  { label: "Start with a focused first phase.", text: "Launch the pages and features that matter most. Add more as the business grows." },
  { label: "Prepare your content early.", text: "Ready text, photos and logos reduce time and cost." },
  { label: "Be clear about must-haves and nice-to-haves.", text: "A clear list prevents scope creep." },
  { label: "Choose features that match your goal.", text: "A local shop does not need what a marketplace needs." },
  { label: "Plan for growth.", text: "A well-structured site is cheaper to expand than one that must be rebuilt." },
  { label: "Decide quickly.", text: "Delays in feedback stretch timelines and raise costs." },
];

const worksheet = [
  "Type of website needed: ______",
  "Approximate number of pages: ______",
  "Must-have features: ______",
  "Nice-to-have features: ______",
  "Integrations needed (payments, WhatsApp, CRM): ______",
  "Content ready (yes, partly, no): ______",
  "Target launch date: ______",
  "Yearly budget for hosting and support: ______",
  "Total budget range I am comfortable with: ______",
];

const compareItems = [
  "Are the pages and features listed clearly?",
  "Is mobile design, basic SEO and security included?",
  "How many design revisions are allowed?",
  "Is there a defined timeline with milestones?",
  "What does support cover, and for how long?",
  "Who owns the domain, files and content?",
  "How are payments split across the project?",
];

const faqs = [
  { q: "How much does web development cost in Moradabad?", a: "It depends on the type of site, pages, features and integrations. We provide a written quote after reviewing your requirements." },
  { q: "Why do website prices vary so much?", a: "Prices differ because of design, features, security, content, integrations and support. Always compare what is included." },
  { q: "Is a cheaper website a better deal?", a: "Not always. Very low prices may mean limited features, weak support or reused templates that cost more to fix later." },
  { q: "What costs come after the website is built?", a: "Domain renewal, hosting, maintenance, updates and any paid tools. Plan for these yearly costs from the start." },
  { q: "Does the quote include mobile design and SEO basics?", a: "It should. Mobile layout and basic SEO setup are part of good development, so confirm them in writing." },
  { q: "Can I start small and add features later?", a: "Yes. A phased approach keeps your budget under control and lets you grow the site over time." },
  { q: "Does an e-commerce site cost more than a business site?", a: "Usually yes, because it needs products, checkout, payments and order management." },
  { q: "How can I get an accurate quote?", a: "Share your goals, page list, features and budget range. The clearer your brief, the more accurate the quote." },
];

const LabelList = ({ items, ordered = false }) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={ordered ? olClass : ulClass}>
      {items.map((item) => (
        <li key={item.label}>
          <strong>{item.label}</strong> {item.text}
        </li>
      ))}
    </Tag>
  );
};

const PlainList = ({ items }) => (
  <ul className={ulClass}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Web Development Cost in Moradabad: What Affects the Price and How
              to Budget Wisely
            </h1>

            <p>
              &quot;How much will my website cost?&quot; is the first question
              almost every business owner asks, and the honest answer is: it
              depends. Two websites that look similar on the surface can differ
              enormously in price, because the real cost sits in what you cannot
              see, such as the number of features, the quality of the code, the
              security and the support after launch.
            </p>

            <p>
              This guide explains what drives web development cost in Moradabad,
              how different kinds of projects compare, which costs people forget
              and how to judge a quote fairly. Our aim is simple: help you spend
              your budget on things that bring customers, not on surprises.
            </p>

            <h3 className={h3Class}>Why There Is No Single Price</h3>

            <p>
              A website is not a ready-made product. It is a project built
              around your business. Asking for one price is like asking what a
              house costs without saying how big it is, where it is or what is
              inside.
            </p>

            <p>
              Reputable companies, including Zentrix Infotech, prepare a written
              quote after understanding your needs. Be cautious of anyone who
              quotes a fixed price without asking a single question. They are
              either using a rigid template or leaving out work that will appear
              later as extra charges.
            </p>

            <h3 className={h3Class}>
              The Main Factors That Decide Web Development Cost
            </h3>

            <LabelList items={factors} ordered />

            <h3 className={h3Class}>Cost by Type of Project</h3>

            <p>
              Instead of quoting figures, here is how project types compare in
              scope, from lighter to heavier.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200 text-left text-sm sm:text-base">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className={thClass}>Project type</th>
                    <th className={thClass}>What it usually involves</th>
                    <th className={thClass}>Relative effort</th>
                  </tr>
                </thead>
                <tbody>
                  {projectTypes.map((row) => (
                    <tr key={row.type}>
                      <td className={`${tdClass} font-semibold text-gray-900`}>
                        {row.type}
                      </td>
                      <td className={tdClass}>{row.involves}</td>
                      <td className={tdClass}>{row.effort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              This table shows direction, not exact numbers. The same type of
              project can still vary based on your specific features.
            </p>

            <h3 className={h3Class}>One-Time Costs vs Yearly Costs</h3>

            <p>
              Many people budget only for the build and are surprised later.
              Separate the two.
            </p>

            <h4 className={h4Class}>One-time costs</h4>

            <PlainList items={oneTime} />

            <h4 className={h4Class}>Recurring or yearly costs</h4>

            <PlainList items={recurring} />

            <p>
              Ask every company for both lists. A cheap build with expensive
              yearly charges is not cheap.
            </p>

            <h3 className={h3Class}>Hidden Costs to Watch For</h3>

            <LabelList items={hiddenCosts} />

            <p>
              Ask directly: &quot;What is not included in this quote?&quot; The
              answer tells you a lot.
            </p>

            <h3 className={h3Class}>Why the Cheapest Quote Can Cost More</h3>

            <p>
              A very low price is tempting, but it often means one of the
              following: a reused template with little customization, missing
              security and speed work, no testing, no SEO structure or no
              support. When problems appear, you pay again to fix them, or
              rebuild the site entirely.
            </p>

            <p>
              The goal is not the lowest price. It is the best value: a site
              that works well, brings enquiries and does not need rescuing a
              year later.
            </p>

            <h3 className={h3Class}>
              How to Keep Costs Sensible Without Cutting Quality
            </h3>

            <LabelList items={keepCosts} />

            <h3 className={h3Class}>A Simple Budgeting Worksheet</h3>

            <p>
              Fill this in before you ask for quotes. It will make every
              conversation clearer.
            </p>

            <PlainList items={worksheet} />

            <p>
              Bring this to your first meeting, and the quote you receive will
              be much more accurate.
            </p>

            <h3 className={h3Class}>How to Compare Quotes Fairly</h3>

            <p>Put each quote side by side and check:</p>

            <PlainList items={compareItems} />

            <p>
              If two quotes differ widely, the difference is usually in scope.
              Make sure you are comparing the same thing.
            </p>

            <h3 className={h3Class}>
              Zentrix Infotech: Transparent Quotes, Practical Plans
            </h3>

            <p>
              Zentrix Infotech provides web development for business websites,
              e-commerce stores and custom web applications, along with UI/UX
              design, mobile apps, software development, cloud solutions and
              digital marketing. We hold a 4.7 out of 5 rating, with more than
              250 projects completed for over 270 clients.
            </p>

            <p>
              We give a written quote after reviewing your requirements, listing
              what is included, the timeline and the support terms. Our
              portfolio includes The Buyzaar Mart, PS Decor, Vasterior,
              Alluring Glimpses, Kamla Devi Group of Institutions and HerbsFox.
              You can visit them to judge the quality for yourself.
            </p>

            <h3 className={h3Class}>Get Your Quote</h3>

            <p>
              Share your goals and your worksheet, and we will recommend a
              practical scope and a clear plan.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Visit:</strong> 12/11, Buddhi Vihar Phase 2, Moradabad,
                Uttar Pradesh 244001
              </li>
              <li>
                <strong>Call:</strong>{" "}
                <a href="tel:+917248800839" className={linkClass}>
                  +91 72488 00839
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a
                  href="https://wa.me/916397036898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  +91 63970 36898
                </a>
              </li>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                  info@zentrixinfotech.com
                </a>
              </li>
            </ul>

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
              currentSlug="/moradabad/web-development-cost-moradabad"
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