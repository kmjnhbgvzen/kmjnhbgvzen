import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const cellClass = "border border-gray-200 px-3 py-2";
const thClass = "border border-gray-200 px-3 py-2 font-semibold text-gray-900";

const coverage = [
  { label: "Website support:", text: "content updates, bug fixes, speed checks, form and contact button checks, and design adjustments" },
  { label: "Software support:", text: "fixing errors, small improvements, user questions and data handling issues in custom software" },
  { label: "Mobile app support:", text: "bug fixes and updates for iOS and Android apps" },
  { label: "Cloud and hosting support:", text: "deployment help, migration support, backups and reliability checks" },
  { label: "Security care:", text: "updates, protected forms, secure logins and backup checks" },
  { label: "Digital marketing support:", text: "keeping search, social and campaign work aligned with your website" },
];

const problems = [
  { problem: "Website is slow", fix: "Checks page weight, hosting and code, then improves speed" },
  { problem: "Website is down", fix: "Identifies the cause, restores service and prevents repeats" },
  { problem: "Contact form not working", fix: "Tests and repairs delivery, and adds spam protection" },
  { problem: "Site looks broken on phones", fix: "Fixes layout and tests on real devices" },
  { problem: "Content needs updating", fix: "Updates text, images, products or pages promptly" },
  { problem: "Software shows errors", fix: "Investigates, fixes and tests the affected feature" },
  { problem: "Staff cannot find or enter data easily", fix: "Adjusts screens and workflows" },
  { problem: "Backups missing or untested", fix: "Sets up and verifies regular backups" },
  { problem: "Security warning or suspicious activity", fix: "Reviews the issue, cleans up and strengthens protection" },
  { problem: "Website not showing in search", fix: "Checks technical SEO basics and indexing" },
  { problem: "Old developer unreachable", fix: "Takes stock of files and access, then stabilises the system" },
];

const preventive = [
  { label: "Regular updates.", text: "Outdated software is one of the most common causes of security problems and bugs." },
  { label: "Scheduled backups.", text: "Backups matter only if they are taken regularly and can actually be restored." },
  { label: "Speed and uptime checks.", text: "Pages that slowly get heavier over time can be tuned before visitors complain." },
  { label: "Form and button testing.", text: "A quick test of your contact, call and WhatsApp options catches silent failures." },
  { label: "Security reviews.", text: "Checking logins, permissions and protections reduces risk." },
  { label: "Content reviews.", text: "Outdated offers, old phone numbers and broken links quietly damage trust." },
  { label: "Domain and hosting renewal tracking.", text: "An expired domain or hosting account can take a business offline overnight." },
];

const selfCheck = [
  "Open your website on your phone using mobile data. Does it load quickly?",
  "Submit your own contact form. Does the enquiry actually reach you?",
  "Tap your call and WhatsApp buttons. Do they work?",
  "Search your business name on Google. Does your website appear with correct details?",
  "Check your domain and hosting renewal dates. Do you know them?",
  "Ask whether you have a recent backup, and who holds it.",
  "Check who has the logins to your website and hosting.",
];

const requestItems = [
  { label: "What is wrong.", text: "Describe what you expected and what actually happened." },
  { label: "Where it happens.", text: "Which page, screen, device or browser." },
  { label: "When it started.", text: "Did it follow a change, an update or a busy period?" },
  { label: "Screenshots or links.", text: "A picture of the problem saves a lot of back and forth." },
  { label: "How urgent it is.", text: "Tell us whether it is stopping orders or enquiries, or is a smaller annoyance." },
  { label: "Your contact details.", text: "So we can reach you quickly with questions." },
];

const goodSupport = [
  { label: "A clear scope.", text: "You know what is covered and what is not." },
  { label: "A simple way to ask for help.", text: "No hunting for a number or form." },
  { label: "One point of contact.", text: "You do not repeat your story to several people." },
  { label: "Honest updates.", text: "You are told what was found, what was done and what to expect." },
  { label: "Root-cause fixes.", text: "Problems are solved, not just hidden for a week." },
  { label: "Documentation.", text: "Important changes and access details are recorded." },
  { label: "Clear ownership.", text: "You know who owns your domain, hosting, code and content." },
  { label: "No unrealistic promises.", text: "A provider that guarantees zero downtime forever is not being straightforward." },
];

const models = [
  { label: "One-time fixes.", text: "Good for a single problem, such as a broken form or a slow page. You describe the issue, we fix it, and the engagement ends." },
  { label: "Ongoing support.", text: "Good for businesses that depend on their website or software every day. Regular updates, checks and quick help are built into the arrangement." },
  { label: "Support after a project.", text: "If we build your website, app or software, ongoing support naturally continues from launch, with the team that already knows your system." },
];

const whyItems = [
  { label: "The team that understands the system.", text: "Our homepage shows 250+ projects and 270+ clients, with a 4.7/5 rating, so we are familiar with a wide range of websites and software." },
  { label: "Six services under one roof.", text: "Design, development, cloud, mobile and marketing are handled together, so problems that cross boundaries are easier to solve." },
  { label: "A real local office.", text: "We are at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001, with a second office listed in Ghaziabad." },
  { label: "Plain-language communication.", text: "You get clear explanations, not jargon." },
  { label: "Honest limits.", text: "We tell you what we can and cannot help with, and we do not promise results nobody can guarantee." },
];

const faqs = [
  { q: "What does IT support cover at Zentrix Infotech?", a: "Support for websites, software, mobile apps, cloud hosting, security basics and related digital marketing setups." },
  { q: "Do you provide computer or network repair?", a: "Our work focuses on digital systems. Please contact us with your need and we will say honestly whether we can help." },
  { q: "Can you support a website you did not build?", a: "Yes. We review the site first, then recommend fixes, support or a rebuild." },
  { q: "How do I report a problem?", a: "Call, WhatsApp or email us with a description, screenshots and how urgent it is." },
  { q: "How fast will you respond?", a: "We aim to respond promptly. Response terms are confirmed in writing for ongoing support arrangements." },
  { q: "Do you offer ongoing support plans?", a: "Yes. Ask us about one-time fixes and ongoing support options for your project." },
  { q: "Will you take backups of my website?", a: "Backups and security checks are part of our support planning. We confirm what is included in writing." },
  { q: "Can small businesses use your support?", a: "Yes. We work with businesses of different sizes and can suggest a suitable arrangement." },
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
              IT Support in Moradabad: Keep Your Website, Software and Cloud
              Running Smoothly
            </h1>

            <p>
              A website goes down on the morning of a big sale. A contact form
              stops sending enquiries for three weeks before anyone notices.
              Software slows to a crawl on the last day of the month. A security
              warning appears, and nobody knows who to call. These are the
              moments when businesses realise that technology needs support as
              much as it needs building.
            </p>

            <p>
              IT support is the ongoing care that keeps your digital systems
              healthy: fixing problems quickly, preventing the ones that can be
              prevented, and making sure small issues do not grow into expensive
              ones. This page explains what IT support involves for your
              website, software, app and cloud setup, the common problems it
              solves, how to raise a request, what a good support relationship
              looks like, and how Zentrix Infotech approaches support from our
              office in Buddhi Vihar, Moradabad.
            </p>

            <h3 className={h3Class}>What IT Support Covers at Zentrix Infotech</h3>

            <p>
              Our work is built around digital systems for business: websites,
              software, mobile apps, cloud infrastructure and the marketing that
              depends on them. Support follows the same scope. Depending on what
              you use, it can include:
            </p>

            <ul className={ulClass}>
              {coverage.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Because we handle design, development, cloud and marketing
              together, issues that cross these areas, such as a slow website
              hurting your ads, can be traced to the real cause instead of being
              passed between vendors.
            </p>

            <p>
              If your need is something different, such as on-site computer
              repair or office network setup, please tell us when you contact us
              so we can confirm honestly whether it is something we can help
              with.
            </p>

            <h3 className={h3Class}>Common Problems IT Support Solves</h3>

            <p>
              Here are everyday issues Moradabad businesses face, and how support
              typically addresses them.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className={thClass}>Problem</th>
                    <th className={thClass}>What support does</th>
                  </tr>
                </thead>
                <tbody>
                  {problems.map((row) => (
                    <tr key={row.problem}>
                      <td className={cellClass}>{row.problem}</td>
                      <td className={cellClass}>{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={h3Class}>
              Preventive Support: Fixing Problems Before They Happen
            </h3>

            <p>
              The best support is the kind you barely notice, because problems
              never reach your customers. Preventive care usually includes:
            </p>

            <ul className={ulClass}>
              {preventive.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Even a simple monthly routine covering these points prevents many
              emergencies.
            </p>

            <h3 className={h3Class}>A Quick Self-Check You Can Do Today</h3>

            <p>Take ten minutes and try these on your own business:</p>

            <ul className={ulClass}>
              {selfCheck.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If any answer is &quot;I do not know&quot;, that is a good sign you
              need a support arrangement.
            </p>

            <h3 className={h3Class}>How to Raise a Support Request</h3>

            <p>
              A clear request gets a faster fix. When you contact us, try to
              include:
            </p>

            <ul className={ulClass}>
              {requestItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              You can send requests by phone, WhatsApp or email. WhatsApp is
              handy for screenshots, while a call suits urgent problems.
            </p>

            <h3 className={h3Class}>What a Good Support Relationship Looks Like</h3>

            <p>
              Whoever you choose, a healthy support arrangement has these
              features:
            </p>

            <ul className={ulClass}>
              {goodSupport.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Support Models: One-Time Fixes or Ongoing Care</h3>

            <ul className={ulClass}>
              {models.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Terms differ by project, so we explain what is included in
              writing. Ask us which model suits your situation.
            </p>

            <h3 className={h3Class}>Who Benefits from IT Support in Moradabad</h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses</strong> depend on
                their catalogue and enquiry forms working reliably, since lost
                enquiries from overseas buyers are hard to recover. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                explains what overseas buyers expect from a site.
              </li>
              <li>
                <strong>Manufacturers and traders</strong> rely on software for
                orders, stock and payments, so errors can slow the whole
                business.
              </li>
              <li>
                <strong>Hospitals, clinics and pharmacies</strong> need
                appointment and contact options that always work. Dr. C.P. Singh
                of Jigyasa Hospital describes a clean, professional website that
                makes appointment booking easy.
              </li>
              <li>
                <strong>Schools and colleges</strong> need notices, admissions
                and resources updated promptly for students and parents.
              </li>
              <li>
                <strong>Retailers and online sellers</strong> need ordering,
                payments and product pages to work during busy seasons.
                Southern Palate shared that their spice e-commerce site is easy
                for customers to browse and order.
              </li>
              <li>
                <strong>Startups and small businesses</strong> often have no
                technical person on the team, so a dependable support partner
                fills the gap.
              </li>
            </ul>

            <h3 className={h3Class}>Why Businesses Choose Zentrix Infotech</h3>

            <ul className={ulClass}>
              {whyItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>
              Get Support or Set Up a Support Arrangement
            </h3>

            <p>
              Whether you have an urgent problem or want to prevent future ones,
              we are happy to help. Call{" "}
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
              . Describe the issue or your setup, and we will suggest the right
              next step.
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
              currentSlug="/it-support-moradabad"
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