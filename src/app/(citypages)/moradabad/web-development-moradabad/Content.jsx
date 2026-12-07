import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const industries = [
  "Healthcare providers need clear doctor, treatment and appointment pages that patients can use on a phone.",
  "Exporters need catalogues, enquiry forms and credibility signals that foreign buyers expect.",
  "Schools and colleges need information that students, parents and faculty can find quickly.",
  "Retailers and brands need online stores that make browsing and ordering simple.",
  "Service businesses need a site that turns a search into a phone call or WhatsApp message.",
];

const services = [
  { label: "Custom Business Websites.", text: "Fully tailored sites that present your brand, services and proof of work clearly. Every page has a purpose and a next step for the visitor." },
  { label: "E-commerce Website Development.", text: "Online stores with product catalogues, search, secure checkout and order management. We have built retail and marketplace platforms, including The Buyzaar Mart and HerbsFox." },
  { label: "Web Application Development.", text: "Portals, dashboards, booking systems and internal tools that help your team work faster and serve customers better." },
  { label: "UI/UX Design.", text: "Interfaces that are easy to understand and pleasant to use, because a confusing layout costs enquiries." },
  { label: "Website Redesign and Upgrades.", text: "If your current site is dated, slow or not mobile-friendly, we rebuild it while keeping the content and search value you already have." },
  { label: "Maintenance and Support.", text: "Updates, backups, security checks and fixes after launch, so your site stays healthy." },
];

const process = [
  { label: "Discovery.", text: "We learn about your business, customers, competitors and goals. This step decides everything that follows." },
  { label: "Planning.", text: "We map the pages, features and structure, and agree on scope in writing." },
  { label: "Design.", text: "We create layouts that reflect your brand and guide visitors toward action. You review and approve before development begins." },
  { label: "Development.", text: "Our developers build the site, connect forms, databases and integrations, and make it responsive across devices." },
  { label: "Content and SEO setup.", text: "We organize content, set titles and descriptions, and structure pages so search engines understand them." },
  { label: "Testing.", text: "We check speed, mobile behavior, forms, links and security across browsers and devices." },
  { label: "Launch and support.", text: "We take the site live, monitor it and stay available for improvements." },
];

const includes = [
  { label: "Mobile-first design.", text: "Most visitors in Moradabad arrive from a phone, so the site is designed for small screens first." },
  { label: "Fast loading.", text: "Optimized images and clean code keep pages quick, which helps both visitors and search rankings." },
  { label: "SEO-friendly structure.", text: "Clean URLs, proper headings, meta tags and logical navigation give your pages a fair chance to rank." },
  { label: "Security basics.", text: "HTTPS, protected forms and safe handling of enquiry data." },
  { label: "Easy contact paths.", text: "Call buttons, WhatsApp links and clear enquiry forms, so interested visitors can reach you in one tap." },
  { label: "Analytics readiness.", text: "Tracking that shows where visitors come from and what they do, so decisions rest on data." },
  { label: "Content you can manage.", text: "Where it makes sense, you can update text and images without calling a developer." },
];

const chooseItems = [
  { label: "Can I see live work?", text: "Visit the websites, not just screenshots." },
  { label: "Who will build my site?", text: "Know whether the team is in-house." },
  { label: "What is included?", text: "Confirm design, development, SEO setup, testing and support." },
  { label: "Who owns the website?", text: "You should own your domain, content and code." },
  { label: "What happens after launch?", text: "Ask about maintenance and how quickly issues get fixed." },
  { label: "How will we communicate?", text: "Look for a named contact and regular updates." },
];

const costFactors = [
  "The number and type of pages",
  "Custom design versus a standard layout",
  "E-commerce, booking, login or other special features",
  "Integrations such as payments, CRM or messaging",
  "Content creation, including copy and images",
  "SEO setup and ongoing maintenance",
];

const faqs = [
  { q: "What does a web development company in Moradabad do?", a: "It designs, builds and maintains websites and web applications, including design, coding, testing, hosting support and ongoing updates." },
  { q: "How long does it take to build a website?", a: "A simple business site often takes a few weeks. Larger stores or custom applications take longer. We confirm a timeline after reviewing your scope." },
  { q: "Will my website work on mobile phones?", a: "Yes. Every site is built mobile-first and tested on different screen sizes before launch." },
  { q: "Can you build an e-commerce store?", a: "Yes. We build online stores with catalogues, secure checkout and order management, based on your products and goals." },
  { q: "Do you help with SEO?", a: "Yes. We set up SEO-friendly structure, titles, descriptions and speed. Ongoing SEO is a separate service, and no one can honestly guarantee rankings." },
  { q: "Can you redesign my existing website?", a: "Yes. We improve design, speed and mobile experience while keeping the content and search value you already have." },
  { q: "Will I own my website?", a: "You should. We agree on ownership of your domain, content and files before the project begins." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates, backups and security checks so your site keeps performing." },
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
              Web Development in Moradabad: Websites and Web Apps Built to
              Bring You Customers
            </h1>

            <p>
              A website is now the first place people look before they call,
              visit or buy. This holds for a Moradabad exporter courting
              overseas buyers, a hospital that wants more appointments, a
              school, a retailer or a growing service business. If your site is
              slow, outdated or awkward on a phone, visitors leave and the
              enquiry goes to someone else.
            </p>

            <p>
              At Zentrix Infotech, we provide web development in Moradabad that
              treats your website as a business tool, not a digital brochure. We
              build custom websites and web applications that load quickly, work
              on every screen, rank better in search and make it easy for
              visitors to contact you.
            </p>

            <h3 className={h3Class}>What Web Development Really Means Today</h3>

            <p>
              Web development is the work of designing, building and
              maintaining websites and web applications. It covers what
              visitors see, such as layout, text and images. It also covers what
              they never see: databases, forms, payment systems, security and
              the code that keeps pages fast.
            </p>

            <p>
              A good project joins three things. Design makes the site clear and
              trustworthy. Engineering makes it fast and reliable. Search and
              conversion thinking makes sure the right people find it and take
              action. Skipping any one of these produces a site that looks fine
              but does not perform.
            </p>

            <h3 className={h3Class}>
              Why Moradabad Businesses Need Professional Web Development
            </h3>

            <p>
              Moradabad has a mix of businesses that few cities match:
              handicraft and brassware exporters, manufacturers, traders,
              hospitals, schools, real estate developers and a fast-growing
              retail sector. Each has the same problem. Customers search online
              first, and your website decides whether they trust you.
            </p>

            <ul className={ulClass}>
              {industries.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              A professionally built website also makes every other marketing
              effort work harder. Ads, social posts and Google listings all send
              people to your site, so a weak site wastes that spend.
            </p>

            <h3 className={h3Class}>Our Web Development Services in Moradabad</h3>

            <p>
              We offer a complete range of web services, so you do not have to
              coordinate several vendors.
            </p>

            <LabelList items={services} />

            <p>
              We choose technology to fit each project instead of forcing every
              client onto one template. A simple company site, a multi-vendor
              store and a custom portal need different foundations.
            </p>

            <h3 className={h3Class}>Our Web Development Process</h3>

            <p>A clear process keeps projects on time and removes surprises.</p>

            <LabelList items={process} ordered />

            <h3 className={h3Class}>What Every Website We Build Includes</h3>

            <p>
              Some things are not optional extras. They are built into every
              project.
            </p>

            <LabelList items={includes} />

            <h3 className={h3Class}>
              Web Development for Different Moradabad Industries
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and manufacturers.</strong> International
                buyers judge you by your website. We build detailed product
                catalogues, enquiry and RFQ forms and trust pages that support
                B2B sales. Our blog covers this topic in depth in its{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  guide on export website development
                </Link>
                .
              </li>
              <li>
                <strong>Hospitals and clinics.</strong> Patients want doctor
                profiles, treatments, timings and easy appointment booking. Our
                work for Jigyasa Hospital reflects this approach.
              </li>
              <li>
                <strong>Education.</strong> Schools and colleges need structured
                information for students and faculty. Our work for Kamla Devi
                Group of Institutions shows how a large educational site can
                stay organized.
              </li>
              <li>
                <strong>Retail and e-commerce.</strong> Clear categories, quick
                search and simple ordering matter most. We have built
                marketplace and natural-products stores that follow these
                principles.
              </li>
              <li>
                <strong>Real estate, interiors and events.</strong> These
                businesses sell visually, so the site must present projects
                beautifully. We have built sites for Vasterior, Alluring
                Glimpses and PS Decor.
              </li>
              <li>
                <strong>Local services.</strong> For shops, dealers and
                professionals, a fast site with clear contact details and local
                search visibility brings steady enquiries.
              </li>
            </ul>

            <h3 className={h3Class}>Proof You Can Check</h3>

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects delivered for over 270 clients. Our portfolio spans
              retail platforms, interior studios, event design, education,
              wellness e-commerce and more.
            </p>

            <p>
              Client feedback points in the same direction. Vasterior described
              its site as modern and professional. PS Decor said its website
              showcased wedding projects well and helped bring more client
              enquiries. Jigyasa Hospital&apos;s team found the site clean and
              easy for booking appointments. Several clients also mention good
              coordination and clear communication.
            </p>

            <p>
              We encourage you to open our portfolio and visit the live sites. A
              good web development partner should be happy to be checked.
            </p>

            <h3 className={h3Class}>
              How to Choose a Web Development Company in Moradabad
            </h3>

            <p>Before you sign, ask a few simple questions.</p>

            <LabelList items={chooseItems} />

            <p>
              Be careful with quotes that are far lower than all others, or with
              promises of guaranteed rankings. Both are warning signs.
            </p>

            <h3 className={h3Class}>What Affects the Cost of Web Development?</h3>

            <p>
              There is no single price for a website because projects differ
              widely. The main factors are:
            </p>

            <ul className={ulClass}>
              {costFactors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              The best way to get an accurate figure is to share your
              requirements and receive a written scope. Starting with a focused
              first version, then adding features as the business grows, is
              often the smartest way to manage budget.
            </p>

            <h3 className={h3Class}>
              Start Your Web Development Project in Moradabad
            </h3>

            <p>
              Whether you need a new website, a redesign or a custom web
              application, Zentrix Infotech can guide you from idea to launch.
              Tell us about your business and goals, and we will suggest a
              practical plan.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Visit us:</strong> 12/11, Buddhi Vihar Phase 2,
                Moradabad, Uttar Pradesh 244001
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
              currentSlug="/moradabad/web-development-in-moradabad"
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