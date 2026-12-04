import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const cellClass = "border border-gray-200 px-3 py-2";
const thClass = "border border-gray-200 px-3 py-2 font-semibold text-gray-900";

const services = [
  { label: "Web development:", text: "business websites, portals, e-commerce stores and web applications" },
  { label: "UI/UX design:", text: "interfaces that are clear, attractive and easy to use" },
  { label: "Mobile app development:", text: "native and cross-platform apps for iOS and Android" },
  { label: "Software development:", text: "custom tools for orders, billing, inventory, CRM and reporting" },
  { label: "Cloud solutions:", text: "deployment, migration and scalable, secure infrastructure" },
  { label: "Digital marketing:", text: "SEO, social media and paid campaigns that bring in customers" },
];

const comparison = [
  { factor: "Range of skills", inhouse: "Limited to the people hired", freelancer: "Usually one or two skills", provider: "Design, development, cloud and marketing together" },
  { factor: "Availability", inhouse: "Daily, but covers leave and notice periods", freelancer: "Depends on one person's schedule", provider: "A team covers absences" },
  { factor: "Continuity", inhouse: "Risk when someone resigns", freelancer: "Risk if the freelancer moves on", provider: "Knowledge stays within the company" },
  { factor: "Management effort", inhouse: "You manage and train staff", freelancer: "You manage tasks closely", provider: "The provider manages delivery" },
  { factor: "Scaling up or down", inhouse: "Slow, tied to hiring", freelancer: "Limited by one person", provider: "Flexible as needs change" },
  { factor: "Accountability", inhouse: "Internal", freelancer: "Individual", provider: "Company, with a written scope" },
];

const models = [
  { label: "Project-based.", text: "You have a defined deliverable, such as a website, a mobile app or a software module. The scope, timeline and terms are agreed in writing, and the project ends at delivery and handover." },
  { label: "Ongoing support or retainer.", text: "You need regular help with updates, fixes, content changes, security checks or marketing. The provider reserves time for you each month." },
  { label: "Hybrid.", text: "A project builds the foundation, and a support arrangement keeps it healthy afterwards. This is the most common model for websites and software, because technology needs care after launch." },
];

const firstWeeks = [
  { label: "Week 1: Understanding.", text: "We learn about your business, customers, goals and current setup. If you already have a website or software, we review it." },
  { label: "Week 2: Planning.", text: "We recommend what to do first, what can wait and how the pieces connect. You receive a written scope with deliverables, timeline and terms." },
  { label: "Weeks 3 to 4: Design and early build.", text: "You see layouts, flows or early versions and give feedback, while the team begins development." },
  { label: "After that: Build, test, launch.", text: "We continue in stages with regular updates, test on real devices, deploy and brief your team." },
];

const expectations = [
  { label: "Ask before advising.", text: "Recommendations should follow understanding, not precede it." },
  { label: "Put scope in writing.", text: "Deliverables, timeline and terms should be clear before work begins." },
  { label: "Name one point of contact.", text: "You should not have to chase several people." },
  { label: "Communicate regularly.", text: "Short, predictable updates prevent worry." },
  { label: "Explain in plain language.", text: "Technical terms should be translated, not used as a shield." },
  { label: "Build security in.", text: "Backups, updates, secure logins and protected forms should be part of the plan." },
  { label: "Stay reachable after launch.", text: "Support options should be clear before you sign." },
  { label: "Be honest about limits.", text: "No provider can guarantee rankings or sales figures." },
];

const helpItems = [
  { label: "Share goals, not only features.", text: "\"More enquiries from exporters\" is more useful than \"a new homepage.\"" },
  { label: "Nominate one decision-maker", text: "who can approve work quickly." },
  { label: "Prepare content early.", text: "Logos, photos, product details and testimonials often cause delays when left until the end." },
  { label: "Give timely feedback.", text: "Delays in feedback are the most common cause of delays in delivery." },
  { label: "Share access carefully.", text: "Provide hosting, domain and account details through secure channels." },
  { label: "Ask questions.", text: "If something is unclear, say so early." },
];

const clients = [
  { label: "Healthcare:", text: "Dr. C.P. Singh of Jigyasa Hospital describes a clean, professional website with easy appointment booking and a consistent rise in patient enquiries through Google and social media. Ahlawat Pharmacy shared that people now discover them through search and social ads." },
  { label: "Retail and franchise:", text: "The Buyzaar Mart appears in our portfolio as a retail and franchise platform, and Arush Gogia described targeted campaigns that brought quality franchise enquiries." },
  { label: "Interiors, events and hospitality:", text: "Vasterior, Alluring Glimpses and PS Decor appear in our portfolio, and Kairvi Fort Resort mentioned a noticeable boost in bookings during peak seasons." },
  { label: "Education:", text: "Kamla Devi Group of Institutions appears in our portfolio, and Mr. Rakesh Kumar Mishra of Kdedu.in described a college website that is informative and easy for students and faculty." },
  { label: "Natural products and food:", text: "HerbsFox is in our portfolio, and Southern Palate shared that their spice e-commerce site is easy for customers to browse and order." },
  { label: "Real estate and local services:", text: "Park Square and Jai Balaji Bath and Tiles shared that campaigns helped them reach buyers, builders and dealers." },
];

const switchSteps = [
  { label: "Secure your assets.", text: "Find out who holds your domain, hosting, code and content." },
  { label: "Document what exists.", text: "Collect logins, files and any specifications." },
  { label: "Request a review.", text: "A short audit tells you what can be saved and what needs rebuilding." },
  { label: "Move in stages.", text: "Fix the most urgent issue first, then improve step by step." },
];

const whyItems = [
  { label: "A local team you can reach.", text: "Our office is at 12/11, Buddhi Vihar Phase 2, Moradabad, with a second office in Ghaziabad." },
  { label: "Six services, one team.", text: "Design, development, cloud and marketing are planned together." },
  { label: "Written scope and plain language.", text: "You know what you are getting and what it involves." },
  { label: "Support beyond launch.", text: "We stay available for maintenance, improvements and growth." },
  { label: "Proof you can verify.", text: "Visit our portfolio, open the live sites and judge the work yourself." },
];

const faqs = [
  { q: "What does an IT service provider do?", a: "It handles websites, software, apps, cloud and marketing so you can focus on running your business." },
  { q: "Which services does Zentrix Infotech provide?", a: "Web development, UI/UX design, mobile apps, software development, cloud solutions and digital marketing." },
  { q: "Is a provider better than hiring in-house staff?", a: "For small and mid-sized businesses, often yes, because you get a team, continuity and lower management effort." },
  { q: "Can small businesses work with you?", a: "Yes. We can suggest a lean first phase and grow with you step by step." },
  { q: "Do you work on one-time projects and ongoing support?", a: "Both. We offer project work and support options for maintenance and improvements." },
  { q: "Where is your office?", a: "12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001. A Ghaziabad office is also listed." },
  { q: "Will I own my website and software?", a: "Ownership terms are agreed in writing before work begins. Always confirm this with any provider." },
  { q: "Can you take over from my current developer?", a: "Yes. We review what exists and recommend whether to improve it or rebuild." },
  { q: "How do I get started?", a: "Call or WhatsApp us, share your goals, and we will suggest next steps with a written scope." },
  { q: "How do I contact Zentrix Infotech?", a: "Call +91 72488 00839, WhatsApp +91 63970 36898, or email info@zentrixinfotech.com." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              IT Service Provider in Moradabad: A Technology Partner for Your
              Business
            </h1>

            <p>
              Most businesses in Moradabad do not have a full IT department, and
              they do not need one. They need a dependable technology partner
              who can build the website, set up the software, manage the cloud,
              support the team and help customers find the business online.
              That partner is an IT service provider.
            </p>

            <p>
              Choosing one is a bigger decision than it looks. You are not just
              buying a project. You are building a working relationship that may
              last years. This page explains what an IT service provider does,
              how it compares with hiring in-house staff or a freelancer, how
              engagements typically work, what to expect in the first weeks, and
              how Zentrix Infotech works with businesses from our office in
              Buddhi Vihar, Moradabad.
            </p>

            <h3 className={h3Class}>What Does an IT Service Provider Do?</h3>

            <p>
              An IT service provider takes responsibility for some or all of a
              business&apos;s technology needs, so the owner can focus on the
              business itself. Depending on your requirements, that can include:
            </p>

            <ul className={ulClass}>
              {services.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Zentrix Infotech offers these six services, which means a
              Moradabad business can plan its website, software and marketing
              together instead of coordinating several separate vendors.
            </p>

            <h3 className={h3Class}>
              IT Service Provider vs In-House Team vs Freelancer
            </h3>

            <p>
              Every option has a place. The right choice depends on your size,
              budget and how steady your technology needs are.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className={thClass}>Factor</th>
                    <th className={thClass}>In-house team</th>
                    <th className={thClass}>Freelancer</th>
                    <th className={thClass}>IT service provider</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.factor}>
                      <td className={cellClass}>{row.factor}</td>
                      <td className={cellClass}>{row.inhouse}</td>
                      <td className={cellClass}>{row.freelancer}</td>
                      <td className={cellClass}>{row.provider}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              An in-house team suits large organisations with constant
              technology work. A freelancer can suit a small, one-off task. For
              most small and mid-sized Moradabad businesses that need several
              skills over time, a provider offers the best balance of range,
              continuity and accountability.
            </p>

            <h3 className={h3Class}>How Engagements Usually Work</h3>

            <p>
              Providers typically work in one of three ways. Ask which fits your
              situation.
            </p>

            <ul className={ulClass}>
              {models.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Whichever model you choose, insist on clarity about what is
              included, how requests are raised, how quickly you can expect
              responses and how changes to scope are handled.
            </p>

            <h3 className={h3Class}>What the First Weeks Look Like</h3>

            <p>
              Knowing what happens early helps you prepare and avoids surprises.
            </p>

            <ul className={ulClass}>
              {firstWeeks.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Timelines vary by project size, so we confirm them in the proposal
              instead of promising a standard number.
            </p>

            <h3 className={h3Class}>What You Can Expect from a Good Provider</h3>

            <p>A reliable IT service provider will:</p>

            <ul className={ulClass}>
              {expectations.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>
              What You Can Do to Help the Project Succeed
            </h3>

            <p>
              A good relationship goes both ways. These simple steps make
              projects smoother and faster:
            </p>

            <ul className={ulClass}>
              {helpItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Who Works with Us</h3>

            <p>
              Our homepage shows a 4.7/5 rating, 250+ projects and 270+ clients
              across many sectors.
            </p>

            <ul className={ulClass}>
              {clients.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              These are clients&apos; own words as published on our site, and we
              are glad to discuss relevant examples for your sector.
            </p>

            <h3 className={h3Class}>Moradabad Business Needs We See Often</h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses</strong> want
                professional catalogue websites, enquiry forms and visibility
                with overseas buyers. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                covers this in detail.
              </li>
              <li>
                <strong>Manufacturers and traders</strong> want software to
                track orders, stock and payments, and a credible online
                presence for dealers.
              </li>
              <li>
                <strong>Clinics and pharmacies</strong> want
                appointment-friendly sites and strong local search visibility.
              </li>
              <li>
                <strong>Schools and colleges</strong> want clear,
                easy-to-update information websites.
              </li>
              <li>
                <strong>Retailers and service businesses</strong> want fast
                mobile pages, online ordering and local visibility.
              </li>
              <li>
                <strong>Startups</strong> want a lean first version that can
                grow, without over-building.
              </li>
            </ul>

            <h3 className={h3Class}>What If You Already Have a Provider?</h3>

            <p>
              Many businesses come to us after a difficult experience: a
              developer who vanished, a website nobody can update, or software
              that never worked as promised. If that sounds familiar, a few
              steps help:
            </p>

            <ul className={ulClass}>
              {switchSteps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Switching providers is easier when you start with a clear picture
              of what you own.
            </p>

            <h3 className={h3Class}>Why Businesses Choose Zentrix Infotech</h3>

            <ul className={ulClass}>
              {whyItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Start the Conversation</h3>

            <p>
              If you are looking for an IT service provider in Moradabad, start
              with a simple discussion about your goals. Call{" "}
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
              . Tell us what you need, and we will recommend a practical next
              step.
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
              currentSlug="/it-service-provider-moradabad"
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