import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const glance = [
  { service: "Business website development", best: "Companies, clinics, schools, professionals", get: "A clear, fast, professional site that generates enquiries" },
  { service: "E-commerce development", best: "Retailers, brands, manufacturers", get: "An online store with catalogue, checkout and order management" },
  { service: "Web application development", best: "Startups and growing businesses", get: "Custom portals, dashboards and booking tools" },
  { service: "UI/UX design", best: "Any project", get: "Interfaces that are easy to understand and use" },
  { service: "Website redesign", best: "Businesses with outdated sites", get: "A modern, faster, mobile-friendly rebuild" },
  { service: "Maintenance and support", best: "All live websites", get: "Updates, backups, security and fixes" },
];

const services = [
  {
    title: "1. Business Website Development",
    what: "A tailored website that presents your company, services and proof of work in a way that builds trust and invites contact.",
    receive: [
      "A custom design reflecting your brand",
      "Pages such as Home, About, Services, Portfolio and Contact",
      "Enquiry forms, click-to-call and WhatsApp buttons",
      "Mobile-first layout and fast loading",
      "Basic SEO setup, including titles, descriptions and clean structure",
    ],
    suits: "Service companies, professionals, schools, clinics, interior studios, event planners and any business whose customers research online before deciding.",
    extra: "Our work for Vasterior, Alluring Glimpses and PS Decor shows how well-designed business sites can present projects beautifully and make it easy for visitors to get in touch.",
  },
  {
    title: "2. E-commerce Website Development",
    what: "A complete online store where customers can browse, choose, pay and track orders.",
    receive: [
      "Product catalogue with categories and search",
      "Secure checkout and payment integration",
      "Order and inventory management",
      "Mobile-friendly shopping experience",
      "Product page structure designed for search engines",
    ],
    suits: "Retailers, handicraft sellers, food and wellness brands, manufacturers selling directly, and franchise models.",
    extra: "We have built e-commerce and marketplace platforms such as The Buyzaar Mart, a multi-category retail and franchise destination, and HerbsFox, a natural wellness marketplace. Clients like Morning Bites and Southern Palate have also praised how easy their sites are for customers to browse and order from.",
  },
  {
    title: "3. Web Application Development",
    what: "Custom software that runs in the browser, built around a specific process in your business.",
    receive: [
      "Secure login and user roles",
      "Dashboards, reports and data management",
      "Booking, ordering or customer portal features",
      "Integration with other tools or systems",
      "Documentation and handover",
    ],
    suits: "Startups building a product, companies replacing spreadsheets and manual work, and organizations that need an internal tool or customer portal.",
    extra: "Because web apps handle sensitive data and daily operations, we focus on security, clear structure and long-term maintainability, not just a working demo.",
  },
  {
    title: "4. UI/UX Design",
    what: "The design layer that decides how your website looks and, more importantly, how easy it is to use.",
    receive: [
      "Page layouts and user journeys",
      "Visual style guided by your brand",
      "Clear navigation and calls to action",
      "Design reviewed and approved by you before development",
    ],
    suits: "Any project, but especially sites where visitors must make a decision, such as booking an appointment, requesting a quote or placing an order.",
    extra: "Good design is not decoration. It removes confusion, and a clear path from interest to enquiry is what turns visitors into customers.",
  },
  {
    title: "5. Website Redesign and Upgrade",
    what: "A rebuild of an existing website that is slow, outdated, hard to use on mobile or no longer reflects your business.",
    receive: [
      "A review of what works and what does not",
      "A modern design and improved structure",
      "Faster performance and mobile responsiveness",
      "Careful handling of existing content and URLs, so search value is protected",
      "A smooth transition to the new site",
    ],
    suits: "Businesses whose site was built years ago, looks dated, loads slowly or no longer brings enquiries.",
    extra: "",
  },
  {
    title: "6. Website Maintenance and Support",
    what: "Ongoing care that keeps your site secure, current and working well after launch.",
    receive: [
      "Software and security updates",
      "Regular backups",
      "Fixes for bugs and broken features",
      "Content changes and small improvements",
      "Monitoring for issues",
    ],
    suits: "Every live website. A site that is never updated gradually becomes slow, insecure or outdated.",
    extra: "",
  },
];

const standards = [
  "Mobile-first design, because most local visitors use phones",
  "Fast loading, through optimized images and clean code",
  "SEO-friendly structure, built in during development",
  "Security basics, including HTTPS and protected forms",
  "Clear contact paths that make enquiries effortless",
  "Analytics readiness, so you can measure results",
];

const industries = [
  { label: "Exporters and manufacturers.", text: "Detailed catalogues, enquiry and quotation forms and trust pages for international buyers." },
  { label: "Healthcare.", text: "Doctor profiles, treatment pages and appointment booking. Jigyasa Hospital's team described its site as clean, professional and easy for booking." },
  { label: "Education.", text: "Structured information for students, parents and faculty, as in our work for Kamla Devi Group of Institutions." },
  { label: "Retail and food.", text: "Easy browsing and ordering for local and online customers." },
  { label: "Real estate and interiors.", text: "Visual presentation of projects that builds confidence in buyers." },
];

const workSteps = [
  { label: "Discovery.", text: "We learn about your goals, customers and competitors." },
  { label: "Scope.", text: "We agree on pages, features and deliverables in writing." },
  { label: "Design.", text: "You review and approve layouts." },
  { label: "Development.", text: "We build, connect features and make the site responsive." },
  { label: "Testing.", text: "We check devices, browsers, forms, speed and security." },
  { label: "Launch.", text: "We take the site live and verify everything." },
  { label: "Support.", text: "We stay available for updates and improvements." },
];

const engagement = [
  { label: "Fixed scope.", text: "Best when requirements are clear, such as a business website with defined pages." },
  { label: "Phased delivery.", text: "Launch the most important pages or features first, then expand. This keeps risk and budget under control." },
  { label: "Ongoing partnership.", text: "Monthly support for updates, improvements and growth." },
];

const needs = [
  "Your logo, brand colors and any existing materials",
  "A list of services or products you want to showcase",
  "Photos, or a plan to arrange them",
  "A single decision-maker who can approve work quickly",
  "Examples of websites you like and dislike",
];

const faqs = [
  { q: "What web development services do you offer in Moradabad?", a: "We offer business websites, e-commerce stores, web applications, UI/UX design, redesigns and ongoing maintenance." },
  { q: "Can I choose just one service?", a: "Yes. Each service can be bought separately or combined, depending on your goals." },
  { q: "Do you build e-commerce stores?", a: "Yes. We build online stores with catalogues, secure checkout and order management." },
  { q: "Will my site be mobile-friendly?", a: "Yes. Every site is designed mobile-first and tested on different screen sizes." },
  { q: "Can you redesign my old website?", a: "Yes. We modernize design, speed and structure while protecting your existing content and search value." },
  { q: "Do you include SEO?", a: "Basic SEO setup is built in. Ongoing SEO is a separate service, and rankings cannot be guaranteed." },
  { q: "How is pricing decided?", a: "Pricing depends on pages, features, design and integrations. We share a written quote after reviewing your needs." },
  { q: "Do you offer support after launch?", a: "Yes. We provide maintenance, updates, backups and security checks." },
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

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Web Development Services in Moradabad: Everything You Need to
              Launch and Grow Online
            </h1>

            <p>
              Every business needs a website, but not every business needs the
              same kind. A bakery that wants online orders, a hospital that
              wants more appointments, an exporter chasing overseas buyers and a
              startup building a product all need different things. That is why
              a single &quot;website package&quot; rarely fits.
            </p>

            <p>
              Zentrix Infotech offers web development services in Moradabad
              that are organized around what you actually want to achieve. This
              page explains each service, what you receive, who it suits best
              and how we work, so you can pick the right starting point with
              confidence.
            </p>

            <h3 className={h3Class}>
              Our Web Development Services at a Glance
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200 text-left text-sm sm:text-base">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className="border border-gray-200 px-3 py-2">
                      Service
                    </th>
                    <th className="border border-gray-200 px-3 py-2">
                      Best for
                    </th>
                    <th className="border border-gray-200 px-3 py-2">
                      What you get
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {glance.map((row) => (
                    <tr key={row.service}>
                      <td className="border border-gray-200 px-3 py-2 font-semibold text-gray-900">
                        {row.service}
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        {row.best}
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        {row.get}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Each service can be bought on its own or combined. Below is how
              each one works.
            </p>

            {services.map((item) => (
              <div key={item.title} className="space-y-3">
                <h3 className={h3Class}>{item.title}</h3>
                <p>
                  <strong>What it is.</strong> {item.what}
                </p>
                <p>
                  <strong>What you receive.</strong>
                </p>
                <ul className={ulClass}>
                  {item.receive.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p>
                  <strong>Who it suits.</strong> {item.suits}
                </p>
                {item.extra ? <p>{item.extra}</p> : null}
              </div>
            ))}

            <h3 className={h3Class}>What Every Service Includes</h3>

            <p>Whichever service you choose, certain standards apply.</p>

            <ul className={ulClass}>
              {standards.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>
              Services for Moradabad&apos;s Key Industries
            </h3>

            <LabelList items={industries} />

            <h3 className={h3Class}>How We Work on Every Project</h3>

            <LabelList items={workSteps} ordered />

            <h3 className={h3Class}>How We Can Work Together</h3>

            <p>
              Projects can be structured in a few ways, depending on your needs.
            </p>

            <LabelList items={engagement} />

            <p>
              Pricing depends on scope, so we provide a written quote after
              understanding your requirements.
            </p>

            <h3 className={h3Class}>What We Need From You</h3>

            <p>
              A smooth project is a shared effort. To keep things moving, please
              be ready with:
            </p>

            <ul className={ulClass}>
              {needs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If you do not have all of this, we can help you prepare it.
            </p>

            <h3 className={h3Class}>Why Businesses Choose Zentrix Infotech</h3>

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects completed for over 270 clients. Beyond web development,
              we offer UI/UX design, mobile apps, software development, cloud
              solutions and digital marketing, so your website can grow
              alongside your brand. Clients have also mentioned how digital
              campaigns helped bring enquiries and bookings alongside their new
              websites.
            </p>

            <h3 className={h3Class}>Start Your Project</h3>

            <p>
              Tell us what you want to achieve, and we will recommend the right
              services, a clear scope and a practical timeline.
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
              currentSlug="/moradabad/web-development-services-in-moradabad"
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