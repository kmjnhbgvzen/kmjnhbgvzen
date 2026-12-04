import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const cellClass = "border border-gray-200 px-3 py-2";
const thClass = "border border-gray-200 px-3 py-2 font-semibold text-gray-900";

const sixAreas = [
  { label: "Understanding.", text: "It listens and asks questions before recommending anything." },
  { label: "Capability.", text: "It has real experience in the kind of work you need." },
  { label: "Proof.", text: "It can show live projects and genuine client feedback." },
  { label: "Process.", text: "It works to a clear scope, timeline and communication routine." },
  { label: "Support.", text: "It stays reachable after launch." },
  { label: "Honesty.", text: "It tells you what you do not need and what the limits are." },
];

const coreServices = [
  { label: "Web development:", text: "business websites, portals, e-commerce stores and web applications" },
  { label: "UI/UX design:", text: "interfaces that are clear, attractive and easy to use" },
  { label: "Mobile app development:", text: "native and cross-platform apps for iOS and Android" },
  { label: "Software development:", text: "custom tools for operations, billing, inventory, CRM and more" },
  { label: "Cloud solutions:", text: "deployment, migration and scalable infrastructure" },
  { label: "Digital marketing:", text: "SEO, social media and paid campaigns that bring the right customers" },
];

const scorecard = [
  { check: "Relevant experience", good: "Live projects similar to yours, not just generic samples" },
  { check: "Client proof", good: "Named clients, testimonials, and willingness to share references" },
  { check: "Scope clarity", good: "Written deliverables, timeline and terms before work starts" },
  { check: "Communication", good: "One point of contact and regular updates" },
  { check: "Mobile and speed focus", good: "Sites and apps tested on real phones" },
  { check: "Security basics", good: "Backups, updates, secure logins and protected forms" },
  { check: "After-launch support", good: "Clear maintenance options and a way to reach the team" },
  { check: "Ownership", good: "You own your website, content, domain and code, as agreed" },
  { check: "Honesty", good: "Admits limits, avoids guarantees it cannot keep" },
  { check: "Local presence", good: "A real office and phone number you can verify" },
];

const proofItems = [
  "Live links to websites or apps the company has built, so you can open them on your own phone",
  "Client names you can verify independently",
  "A reference call with a past client, where they agree",
  "A sample proposal showing how scope and terms are written",
  "An explanation of the process, from the first call to launch and support",
  "Details of who will actually work on your project",
];

const redFlags = [
  { label: "Guarantees rankings or results.", text: "No honest company can promise a specific Google position or sales figure." },
  { label: "Cannot show live work", text: "or shows screenshots that you cannot verify." },
  { label: "Avoids written scope.", text: "Verbal promises disappear when problems appear." },
  { label: "Quotes without asking questions.", text: "A price given before understanding your business is a guess." },
  { label: "Pushes services you do not need.", text: "A good provider tells you what can wait." },
  { label: "Keeps ownership unclear.", text: "You should know who owns the domain, hosting accounts, code and content." },
  { label: "Disappears after launch.", text: "Ask exactly how support works before you sign." },
  { label: "Has no verifiable local presence", text: "when you want to meet face to face." },
];

const businessTypes = [
  { label: "Exporters and handicraft businesses", text: "should look for experience with catalogue websites, enquiry forms and search visibility for overseas buyers." },
  { label: "Manufacturers and traders", text: "should look for dashboards, order and stock tools, and a professional company profile for dealers and buyers." },
  { label: "Hospitals, clinics and pharmacies", text: "need appointment-friendly sites, local search visibility and careful handling of patient enquiries." },
  { label: "Schools and colleges", text: "need information-rich, easy-to-update websites for admissions, notices and resources." },
  { label: "Retail and service businesses", text: "need fast mobile pages, online ordering where relevant, and local visibility." },
  { label: "Startups", text: "need a company that can recommend a lean first version and grow it later, instead of selling everything at once." },
];

const steps = [
  { label: "Step 1: Conversation.", text: "You tell us your goals. We ask questions and listen." },
  { label: "Step 2: Recommendation.", text: "We suggest what fits your situation, including what can wait." },
  { label: "Step 3: Written scope.", text: "You receive deliverables, timeline and terms in writing." },
  { label: "Step 4: Build.", text: "We design, develop and test, with regular updates and a single point of contact." },
  { label: "Step 5: Launch and handover.", text: "We deploy, check everything and brief your team." },
  { label: "Step 6: Support and growth.", text: "We remain available for maintenance, improvements and marketing support." },
];

const faqs = [
  { q: "How do I find the best IT company in Moradabad?", a: "Shortlist two or three providers, check live work and client proof, compare written scopes, and score them on a simple checklist." },
  { q: "Is Zentrix Infotech the best IT company in Moradabad?", a: "We let our work answer that. Review our portfolio, client feedback and 4.7/5 rating, then compare us with others." },
  { q: "What services does Zentrix Infotech offer?", a: "Web development, UI/UX design, mobile apps, custom software, cloud solutions and digital marketing." },
  { q: "Where is your office?", a: "12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001. A Ghaziabad office is also listed." },
  { q: "Can I see your past work?", a: "Yes. Our portfolio includes The Buyzaar Mart, HerbsFox, PS Decor, Vasterior and Kamla Devi Group of Institutions." },
  { q: "Should I choose the cheapest IT company?", a: "Not automatically. Compare scope, support and ownership, since low prices can hide extra costs later." },
  { q: "Do you work with small businesses and startups?", a: "Yes. We help businesses of different sizes, and can suggest a lean first phase." },
  { q: "Will I own my website and code?", a: "Ownership terms are agreed in writing before work begins. Always confirm this with any provider." },
  { q: "Do you offer support after launch?", a: "Yes. Ask us about maintenance and support options for your project." },
  { q: "How do I contact Zentrix Infotech?", a: "Call +91 72488 00839, WhatsApp +91 63970 36898, or email info@zentrixinfotech.com." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Best IT Company in Moradabad: How to Choose the Right One for Your
              Business
            </h1>

            <p>
              Everyone searching for the best IT company in Moradabad wants the
              same thing: a team that delivers what it promises, explains
              things clearly and stays around after the project ends. The
              difficulty is that almost every company describes itself as the
              best. Ratings can be inflated, portfolios can be borrowed and
              sales calls always sound confident.
            </p>

            <p>
              So instead of asking one more company to tell you it is the best,
              this guide shows you how to judge for yourself. It covers what
              &quot;best&quot; should mean for your business, a simple
              scorecard you can use on any provider, the proof worth asking
              for, the red flags to avoid, and what Zentrix Infotech can show
              you from our office in Buddhi Vihar, Moradabad. We would rather
              you choose with confidence than choose because of a slogan.
            </p>

            <h3 className={h3Class}>What &quot;Best&quot; Actually Means</h3>

            <p>
              &quot;Best&quot; is not a single title. The best IT company for an
              exporter who needs a catalogue website is different from the best
              one for a hospital that needs appointment booking, or a retailer
              who needs an online store. The right question is not &quot;who is
              the best overall?&quot; but &quot;who is the best fit for my
              needs, my budget and my way of working?&quot;
            </p>

            <p>A strong IT company usually does well in six areas:</p>

            <ul className={ulClass}>
              {sixAreas.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              If a company scores well on all six, it deserves serious
              consideration, whatever it calls itself.
            </p>

            <h3 className={h3Class}>IT Services a Complete Company Should Cover</h3>

            <p>
              Depending on your needs, you may require one service or several.
              Zentrix Infotech offers six core services, which is a useful
              benchmark for what a full-service IT company in Moradabad can
              provide:
            </p>

            <ul className={ulClass}>
              {coreServices.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              A company that handles these under one roof can plan them
              together. That matters because a website, an app and a marketing
              campaign work better when they share the same strategy and the
              same team.
            </p>

            <h3 className={h3Class}>A Simple Scorecard to Compare IT Companies</h3>

            <p>
              Shortlist two or three companies and score each from 1 to 5 on
              these points. The numbers make the comparison fair and keep a
              smooth presentation from swaying you.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className={thClass}>What to check</th>
                    <th className={thClass}>What a good answer looks like</th>
                  </tr>
                </thead>
                <tbody>
                  {scorecard.map((row) => (
                    <tr key={row.check}>
                      <td className={cellClass}>{row.check}</td>
                      <td className={cellClass}>{row.good}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Add up the scores. A company that wins on proof, clarity and
              support is usually a safer choice than one that wins only on
              price or presentation.
            </p>

            <h3 className={h3Class}>Proof You Can Ask Any IT Company For</h3>

            <p>Claims are easy. Evidence takes effort. Before you decide, ask for:</p>

            <ul className={ulClass}>
              {proofItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Do not hesitate to ask. A confident company welcomes verification.
            </p>

            <h3 className={h3Class}>What Zentrix Infotech Can Show You</h3>

            <p>
              We would rather give you things to check than adjectives to
              believe. From our homepage and portfolio, here is what you can
              verify:
            </p>

            <ul className={ulClass}>
              <li>
                A 4.7/5 client rating, with 250+ projects and 270+ clients
                listed on our site
              </li>
              <li>
                A real Moradabad office at 12/11, Buddhi Vihar Phase 2,
                Moradabad, Uttar Pradesh 244001, with a second office listed in
                Ghaziabad
              </li>
              <li>
                Live portfolio projects across industries, including The Buyzaar
                Mart (retail and franchise platform), HerbsFox (organic herbs
                and spices marketplace), PS Decor (wedding and event platform),
                Vasterior (interior design), Alluring Glimpses (interior and
                visual storytelling) and Kamla Devi Group of Institutions
                (education)
              </li>
              <li>
                Client feedback in clients&apos; own words. Dr. C.P. Singh of
                Jigyasa Hospital describes a clean, professional website with
                easy appointment booking and a steady rise in patient enquiries
                through Google and social media. Ahlawat Pharmacy shared that
                people now discover them through search and social ads. Arush
                Gogia of The Buyzaar Mart described targeted campaigns that
                brought quality franchise enquiries.
              </li>
              <li>
                Direct contact numbers you can call right now:{" "}
                <a href="tel:+917248800839" className={linkClass}>
                  +91 72488 00839
                </a>{" "}
                and{" "}
                <a
                  href="https://wa.me/916397036898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  +91 63970 36898
                </a>{" "}
                (WhatsApp)
              </li>
            </ul>

            <p>
              Open our portfolio, visit the sites, and judge the quality
              yourself. If you want to speak to a past client, ask us, and we
              will discuss it.
            </p>

            <h3 className={h3Class}>Red Flags When Choosing an IT Company</h3>

            <p>Be cautious if a company:</p>

            <ul className={ulClass}>
              {redFlags.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              One red flag is a reason to ask more questions. Several together
              are a reason to walk away.
            </p>

            <h3 className={h3Class}>Match the Company to Your Business Type</h3>

            <ul className={ulClass}>
              {businessTypes.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Ask each shortlisted company to show work close to your own
              sector. For exporters, our{" "}
              <Link
                href="/blog/export-website-development-for-exporters"
                className={linkClass}
              >
                blog on export website development
              </Link>{" "}
              explains what to look for.
            </p>

            <h3 className={h3Class}>Start Small: A Pilot Beats a Promise</h3>

            <p>
              If you are unsure, reduce the risk. Instead of committing to a
              large project on day one, start with a smaller first phase: a
              website audit, a landing page, a first module of software or a
              focused campaign. You will quickly learn how the team
              communicates, meets deadlines and handles feedback. If it goes
              well, expand. If not, you have lost very little.
            </p>

            <h3 className={h3Class}>How Zentrix Infotech Works with New Clients</h3>

            <ul className={ulClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Us and Compare</h3>

            <p>
              We are not asking you to take our word for anything. Visit our
              portfolio, call a few providers, use the scorecard above, and
              compare. If Zentrix Infotech earns your confidence, we would be
              glad to work with you.
            </p>

            <p>
              Call{" "}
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
              </a>{" "}
              to discuss your project.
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
              currentSlug="/best-it-company-in-moradabad"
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