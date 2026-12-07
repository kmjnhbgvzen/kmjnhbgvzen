import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const companySkills = [
  { label: "Strategy and planning", text: "to define goals, pages and features" },
  { label: "UI/UX design", text: "so the site looks professional and is easy to use" },
  { label: "Front-end development", text: "for everything visitors see and click" },
  { label: "Back-end development", text: "for databases, accounts, payments and integrations" },
  { label: "Testing and quality assurance", text: "to catch problems before launch" },
  { label: "SEO and performance setup", text: "so the site is fast and search-friendly" },
  { label: "Support and maintenance", text: "to keep the site secure and current" },
];

const services = [
  { label: "Business websites.", text: "Professional, fast and mobile-friendly sites for companies, clinics, schools, studios and service providers." },
  { label: "E-commerce development.", text: "Online stores with product catalogues, secure checkout and order management." },
  { label: "Web application development.", text: "Portals, dashboards, booking systems and internal tools built around your processes." },
  { label: "UI/UX design.", text: "Layouts and user journeys that make it easy for visitors to find information and take action." },
  { label: "Website redesign.", text: "A modern rebuild for outdated or slow sites, protecting existing content and search value." },
  { label: "Maintenance and support.", text: "Updates, backups, security checks and fixes after launch." },
];

const team = [
  { label: "Project lead.", text: "Your main point of contact, who manages timelines, scope and communication." },
  { label: "UI/UX designer.", text: "Creates layouts, visual style and user flow, guided by your brand." },
  { label: "Front-end developer.", text: "Turns the approved design into a responsive, fast website." },
  { label: "Back-end developer.", text: "Builds the systems behind the scenes, such as databases, forms, payment connections and admin panels." },
  { label: "Quality tester.", text: "Checks devices, browsers, forms, links, speed and security." },
  { label: "Marketing and SEO support.", text: "Helps ensure the site is ready to be found and to convert visitors." },
];

const lifecycle = [
  { label: "Discovery call.", text: "We listen to your goals, customers, competitors and constraints." },
  { label: "Proposal and scope.", text: "You receive a written scope listing pages, features, timeline and support terms." },
  { label: "Design phase.", text: "We prepare layouts for key pages. You review and approve before any development starts." },
  { label: "Development phase.", text: "We build the site in stages, connect features and make it responsive." },
  { label: "Content and SEO setup.", text: "We organize content and set up titles, descriptions and structure." },
  { label: "Testing phase.", text: "We test thoroughly across devices and browsers." },
  { label: "Launch.", text: "We go live carefully and verify everything works." },
  { label: "Support.", text: "We remain available for updates, fixes and improvements." },
];

const qualityChecks = [
  "Mobile checks on different screen sizes",
  "Speed checks to keep pages loading quickly",
  "Form and link testing so every enquiry reaches you",
  "Browser testing across commonly used browsers",
  "Security basics, including HTTPS and protected forms",
  "SEO checks for headings, metadata and structure",
  "Content review for spelling, contact details and clarity",
];

const communication = [
  "One clear point of contact",
  "A written scope and timeline from the start",
  "Regular progress updates",
  "Honest feedback when something will take longer",
  "Reviews at the design and testing stages, so you stay in control",
];

const ways = [
  { label: "Fixed-scope project.", text: "Best for clear requirements, such as a business website with defined pages." },
  { label: "Phased delivery.", text: "Launch the essential pages or features first, then expand. This approach manages risk and budget." },
  { label: "Ongoing partnership.", text: "Monthly support for maintenance, improvements and growth." },
];

const industries = [
  { label: "Retail and e-commerce:", text: "platforms such as The Buyzaar Mart and HerbsFox" },
  { label: "Interior design and lifestyle:", text: "Vasterior and Alluring Glimpses" },
  { label: "Events and weddings:", text: "PS Decor" },
  { label: "Education:", text: "Kamla Devi Group of Institutions" },
  { label: "Healthcare:", text: "Jigyasa Hospital" },
  { label: "Hospitality and food:", text: "clients including Kairvi Fort Resort, Morning Bites and Southern Palate" },
];

const faqs = [
  { q: "What does a web development company do?", a: "It plans, designs, builds, tests, launches and maintains websites and web applications using a team of specialists." },
  { q: "What services does Zentrix Infotech offer?", a: "Business websites, e-commerce stores, web applications, UI/UX design, redesigns and ongoing maintenance." },
  { q: "How long does a website project take?", a: "Simple sites often take a few weeks. Stores and custom applications take longer. We confirm a timeline in the written scope." },
  { q: "How is the price decided?", a: "It depends on pages, features, design and integrations. We provide a written quote after reviewing your requirements." },
  { q: "Will my website be mobile-friendly?", a: "Yes. Every site is designed mobile-first and tested on different screens before launch." },
  { q: "Will I own my website?", a: "Yes. Ownership of your domain, content and files is agreed in writing before the project begins." },
  { q: "Do you build e-commerce websites?", a: "Yes. We build online stores and marketplaces, including The Buyzaar Mart and HerbsFox." },
  { q: "Do you support websites after launch?", a: "Yes. We provide maintenance, updates, backups and security checks." },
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
              Web Development Company in Moradabad: A Team That Builds Websites
              That Work for Your Business
            </h1>

            <p>
              Choosing a web development company is a decision about trust. You
              are handing over a key part of your business presence, and you
              want to know who will do the work, how it will be done and what
              happens when something needs fixing.
            </p>

            <p>
              Zentrix Infotech is a web development company based in Moradabad,
              serving businesses across industries with custom websites,
              e-commerce stores and web applications. We were built on a simple
              idea: bridge the gap between technology and real business
              challenges. This page explains who we are, how our team works,
              what quality checks every project passes through and what you can
              expect when you work with us.
            </p>

            <h3 className={h3Class}>What a Web Development Company Does</h3>

            <p>
              A web development company designs, builds, launches and maintains
              websites and web applications. Unlike a single freelancer, a
              company brings together several skills in one team:
            </p>

            <LabelList items={companySkills} />

            <p>
              When these skills work together under one process, projects run
              more smoothly and the result is more dependable.
            </p>

            <h3 className={h3Class}>Who We Are</h3>

            <p>
              Zentrix Infotech is a team of technologists who build smart,
              user-focused solutions that solve real problems. We work on trust,
              transparency and long-term value, not quick fixes. Our offices are
              in Moradabad, at Buddhi Vihar Phase 2, and Ghaziabad, so you can
              meet us in person when it helps.
            </p>

            <p>
              Our numbers reflect that approach. We hold a 4.7 out of 5 rating,
              with more than 250 projects delivered for over 270 clients. Beyond
              web development, we provide UI/UX design, mobile apps, software
              development, cloud solutions and digital marketing. This breadth
              means your website is never planned in isolation from your wider
              growth.
            </p>

            <h3 className={h3Class}>Web Development Services We Provide</h3>

            <LabelList items={services} />

            <h3 className={h3Class}>The Team Behind Your Project</h3>

            <p>Understanding who does what helps you know what to expect.</p>

            <LabelList items={team} />

            <p>
              On smaller projects, one person may cover more than one role. What
              matters is that every role is covered, so nothing is skipped.
            </p>

            <h3 className={h3Class}>Our Project Lifecycle</h3>

            <LabelList items={lifecycle} ordered />

            <h3 className={h3Class}>Quality Checks on Every Project</h3>

            <p>
              Quality is not left to chance. Before launch, every site goes
              through checks like these:
            </p>

            <PlainList items={qualityChecks} />

            <p>
              These checks are what separate a website that merely looks
              finished from one that is ready for real customers.
            </p>

            <h3 className={h3Class}>Security and Reliability</h3>

            <p>
              Your website often collects customer details, so safe handling
              matters. We build with secure practices from the start, protect
              forms and admin areas, and recommend regular updates and backups
              after launch. For custom web applications, we pay particular
              attention to access control and data handling.
            </p>

            <h3 className={h3Class}>How We Communicate</h3>

            <p>
              Good communication prevents most project problems. You can expect:
            </p>

            <PlainList items={communication} />

            <p>
              You can reach us by phone, WhatsApp or email, and meet in person
              at our Moradabad office.
            </p>

            <h3 className={h3Class}>Ways to Work With Us</h3>

            <LabelList items={ways} />

            <p>
              We provide a written quote after understanding your needs, because
              pricing depends on the type of site, features, integrations and
              support.
            </p>

            <h3 className={h3Class}>Industries We Serve</h3>

            <p>Our experience covers a wide range of sectors.</p>

            <LabelList items={industries} />

            <p>
              Each sector has different needs, from catalogues and booking to
              information structure and trust signals. We tailor the site to
              those needs instead of reusing one template.
            </p>

            <h3 className={h3Class}>What Our Clients Say</h3>

            <p>
              Vasterior described its website as modern and professional.
              Alluring Glimpses said the design reflects its style and is easy
              for clients to navigate. PS Decor said its site showcases wedding
              projects beautifully and helped bring more client enquiries.
              Jigyasa Hospital found its site clean and professional, with easy
              appointment booking. Kairvi Fort Resort valued both the elegant,
              functional site and the digital campaigns that supported bookings.
            </p>

            <p>
              We encourage you to open our portfolio and test the sites
              yourself.
            </p>

            <h3 className={h3Class}>What We Need From You</h3>

            <p>
              A smooth project is a shared effort. Please be ready with your
              goals, logo and brand details, a list of services or products,
              photos or a plan to arrange them, and a single decision-maker who
              can approve work quickly.
            </p>

            <h3 className={h3Class}>
              Work With a Web Development Company in Moradabad You Can Check
            </h3>

            <p>
              If you are building a new website, redesigning an old one or
              planning a custom web application, we would be glad to hear from
              you. Tell us about your business, and we will propose a clear
              scope, a practical plan and a realistic timeline.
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
              currentSlug="/moradabad/web-development-company-in-moradabad"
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