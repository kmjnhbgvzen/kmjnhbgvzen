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

const techServices = [
  { label: "Web development:", text: "business websites, portals, e-commerce stores and web applications" },
  { label: "UI/UX design:", text: "clear, attractive interfaces that people find easy to use" },
  { label: "Mobile app development:", text: "native and cross-platform apps for iOS and Android" },
  { label: "Software development:", text: "custom tools for billing, inventory, CRM, reporting and workflow automation" },
  { label: "Cloud solutions:", text: "deployment, migration and scalable, secure infrastructure" },
  { label: "Digital marketing:", text: "SEO, social media and paid campaigns that bring customers to you" },
];

const comparison = [
  { area: "First conversation", average: "Quotes quickly, asks little", strong: "Asks about your goals and customers first" },
  { area: "Recommendations", average: "Sells everything", strong: "Says what you need now and what can wait" },
  { area: "Scope", average: "Verbal or vague", strong: "Written deliverables, timeline and terms" },
  { area: "Design", average: "Looks good on a desktop only", strong: "Tested on real phones first" },
  { area: "Speed", average: "Heavy pages, slow loading", strong: "Fast pages and efficient code" },
  { area: "Security", average: "Treated as an extra", strong: "Backups, updates and secure logins built in" },
  { area: "Communication", average: "Silence until delivery", strong: "Regular updates, one point of contact" },
  { area: "After launch", average: "Hard to reach", strong: "Clear support and maintenance options" },
  { area: "Claims", average: "Guarantees rankings and results", strong: "Honest about what can and cannot be promised" },
];

const problems = [
  { problem: "Customers cannot find us online.", text: "You likely need a professional website with SEO foundations and local search visibility. Website development plus digital marketing is the usual starting point." },
  { problem: "We get visitors but few enquiries.", text: "The issue is often design or trust. UI/UX improvements, clear call and WhatsApp buttons, testimonials and faster pages can help." },
  { problem: "We handle orders, stock and billing manually.", text: "Custom software can replace spreadsheets and notebooks with one reliable system and clearer reporting." },
  { problem: "We want to sell products online.", text: "An e-commerce website with simple browsing, ordering and delivery workflows is the right step. Southern Palate shared that their spice e-commerce site is easy for customers to browse and order from." },
  { problem: "Our dealers, staff or customers would prefer an app.", text: "A mobile app may suit you, but only if there is a clear reason for people to install it. A short consultation can confirm whether an app or a mobile-friendly website is the better first step." },
  { problem: "Our website is slow or goes down often.", text: "Cloud and hosting improvements, along with a speed review, can stabilise it." },
  { problem: "We want leads, not just traffic.", text: "Digital marketing that combines search, social media and targeted ads, supported by a website built to convert, is usually the answer. Jai Balaji Bath and Tiles shared that campaigns helped them reach new builders and dealers and improve local visibility." },
];

const practice = [
  { title: "Listening before building", text: "The best projects begin with questions about your customers, your competition, your team and your goals. Skipping this step is the most common reason technology projects disappoint." },
  { title: "Mobile-first design", text: "Most people in Moradabad and across India browse on their phones, often on mobile data. A website or app that feels slow or cramped on a phone loses customers, however good it looks on a large screen." },
  { title: "Clear ownership and documentation", text: "You should know who owns the domain, the hosting account, the code and the content. These points should be agreed in writing before work starts." },
  { title: "Security as a default", text: "Business sites collect enquiries, orders and personal details. Regular updates, backups, protected forms, secure logins and encrypted connections should be part of the plan, not optional extras." },
  { title: "Support after launch", text: "Technology needs care. Content changes, software updates and small fixes keep appearing after launch. A provider that is easy to reach makes this painless." },
  { title: "Honest expectations", text: "No company can guarantee a Google ranking or a sales figure. A provider that is honest about this is easier to trust on everything else." },
];

const roadmap = [
  { label: "Quarter 1: Foundation.", text: "Review your current website and online presence. Fix the basics: a clear, mobile-friendly website, working contact buttons, a claimed Google Business Profile and correct business details everywhere." },
  { label: "Quarter 2: Visibility.", text: "Add search optimisation, helpful service or product pages, and a steady content routine. Begin simple local marketing if the budget allows." },
  { label: "Quarter 3: Efficiency.", text: "Look at where your team loses time. Consider a small software tool for orders, stock, billing or customer follow-up. Start with the one process that causes the most pain." },
  { label: "Quarter 4: Growth.", text: "Review what worked. Consider online ordering, an app, or paid campaigns, depending on your results. Plan next year's priorities from real data." },
];

const verifyItems = [
  "4.7/5 client rating, 250+ projects and 270+ clients listed on our site",
  "A Moradabad office at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001, and a Ghaziabad office",
  "Portfolio work including The Buyzaar Mart, HerbsFox, PS Decor, Vasterior, Alluring Glimpses and Kamla Devi Group of Institutions",
  "Client feedback from businesses such as Jigyasa Hospital, Ahlawat Pharmacy, Kairvi Fort Resort, Park Square and Hawk Eye Shooting Institute",
  "Six services under one roof, so design, development, cloud and marketing can be planned together",
];

const steps = [
  { label: "Step 1: Conversation.", text: "You explain the problem or goal." },
  { label: "Step 2: Recommendation.", text: "We suggest the service or combination that fits, including what can wait." },
  { label: "Step 3: Written scope.", text: "You receive deliverables, timeline and terms in writing." },
  { label: "Step 4: Design and build.", text: "We design, develop and test, with regular updates." },
  { label: "Step 5: Launch.", text: "We deploy, check everything works and brief your team." },
  { label: "Step 6: Support and growth.", text: "We remain available for maintenance, improvements and marketing support." },
];

const questions = [
  "Which of my problems will this service solve, and how will we measure it?",
  "What is included in the scope, and what costs extra?",
  "Who owns the website, code, domain and content?",
  "How will it work on mobile phones?",
  "What security and backup measures are included?",
  "How do I get support after launch?",
  "Can I see similar projects and speak to a past client?",
];

const faqs = [
  { q: "What are tech services?", a: "They include websites, apps, custom software, cloud setup, UI/UX design and digital marketing that help a business work and grow." },
  { q: "How do I choose the best tech services in Moradabad?", a: "Start with your problem, shortlist providers, check live work and client feedback, and compare written scopes." },
  { q: "Is Zentrix Infotech the best tech company in Moradabad?", a: "We let our work speak. Review our portfolio, client feedback and 4.7/5 rating, then compare us with others." },
  { q: "Which tech services does Zentrix Infotech offer?", a: "Web development, UI/UX design, mobile apps, software development, cloud solutions and digital marketing." },
  { q: "Where is your office?", a: "12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001. A Ghaziabad office is also listed." },
  { q: "I am a small business. Can you help?", a: "Yes. We can suggest a lean first phase and help you grow in steps." },
  { q: "Do I need an app or just a website?", a: "It depends on your customers. We can advise after understanding your goals." },
  { q: "Can you guarantee Google rankings?", a: "No. No honest provider can. We focus on solid SEO foundations and clear reporting." },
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
              Best Tech Services in Moradabad: Match the Right Technology to
              Your Business
            </h1>

            <p>
              Searching for the best tech services in Moradabad usually starts
              with a problem, not a product. A shop owner wants more customers.
              An exporter wants overseas buyers to take the business seriously.
              A clinic wants fewer missed appointments. A manufacturer wants to
              stop tracking orders in notebooks. Technology is the tool, but
              the real question is: which tech service solves my problem, and
              who can deliver it well?
            </p>

            <p>
              This guide starts from the problem. It explains what the main
              tech services are, what separates average service from strong
              service, how to match services to common business problems, and
              how a Moradabad business can plan its technology over the next
              twelve months. It also shows what Zentrix Infotech can
              demonstrate from our office in Buddhi Vihar. We will not call
              ourselves the best on your behalf. We will give you what you need
              to decide.
            </p>

            <h3 className={h3Class}>What Counts as &quot;Tech Services&quot;?</h3>

            <p>
              Tech services is a broad phrase. For most businesses it means some
              combination of the following:
            </p>

            <ul className={ulClass}>
              {techServices.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              These are the six services Zentrix Infotech offers. They overlap
              more than most people expect. A good website needs reliable
              hosting. A good app needs good design. A good marketing campaign
              needs a website that converts. That is why many businesses prefer
              one team that sees the whole picture instead of managing four
              separate vendors.
            </p>

            <h3 className={h3Class}>Average Service vs Strong Service</h3>

            <p>
              Two companies can offer the same service list and deliver very
              different results. Here is how the difference usually shows.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className={thClass}>Area</th>
                    <th className={thClass}>Average service</th>
                    <th className={thClass}>Strong service</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.area}>
                      <td className={cellClass}>{row.area}</td>
                      <td className={cellClass}>{row.average}</td>
                      <td className={cellClass}>{row.strong}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Use this table when you speak to any provider. Their answers will
              show you quickly which column they belong in.
            </p>

            <h3 className={h3Class}>Match the Tech Service to Your Problem</h3>

            <p>Start with the problem, then pick the service.</p>

            {problems.map((item) => (
              <div key={item.problem} className="space-y-2">
                <h4 className={h4Class}>&quot;{item.problem}&quot;</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <p>
              If your situation does not fit neatly, that is normal. Describe
              it, and we will help you find the right starting point.
            </p>

            <h3 className={h3Class}>What Strong Tech Service Looks Like in Practice</h3>

            {practice.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>A 12-Month Tech Roadmap for a Moradabad Business</h3>

            <p>
              Many owners worry about trying to do everything at once. A phased
              plan is calmer and usually cheaper. Here is a sample roadmap you
              can adapt.
            </p>

            <ul className={ulClass}>
              {roadmap.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              The exact order depends on your business. A retailer may begin
              with e-commerce. A hospital may begin with appointment-friendly
              web pages and local visibility. A manufacturer may begin with
              software. The point is to move in steps and learn as you go.
            </p>

            <h3 className={h3Class}>Which Moradabad Businesses Benefit Most</h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses</strong> benefit
                from professional catalogue websites, enquiry forms and
                visibility with overseas buyers. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                covers this in more detail.
              </li>
              <li>
                <strong>Manufacturers and traders</strong> benefit from
                software that tracks orders, stock and payments, plus a
                credible web presence for dealers and buyers.
              </li>
              <li>
                <strong>Hospitals, clinics and pharmacies</strong> benefit from
                clean websites, easy appointment or enquiry options and strong
                local search presence. Dr. C.P. Singh of Jigyasa Hospital
                describes a clean, professional site and a consistent rise in
                patient enquiries through Google and social media. Ahlawat
                Pharmacy shared that people now discover them through search
                and social ads.
              </li>
              <li>
                <strong>Schools and colleges</strong> benefit from
                information-rich websites that students, parents and faculty
                can use easily. Kamla Devi Group of Institutions appears in our
                portfolio.
              </li>
              <li>
                <strong>Retail and local services</strong> benefit from online
                ordering, fast mobile pages and local visibility.
              </li>
              <li>
                <strong>Startups</strong> benefit from a lean first version
                that can grow, instead of a large build before the idea is
                tested.
              </li>
            </ul>

            <h3 className={h3Class}>What Zentrix Infotech Can Show You</h3>

            <p>You can verify the following from our homepage and portfolio:</p>

            <ul className={ulClass}>
              {verifyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Visit the live projects, open them on your phone, and judge the
              quality yourself.
            </p>

            <h3 className={h3Class}>How a Project with Zentrix Infotech Works</h3>

            <ul className={ulClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Questions to Ask Before You Choose</h3>

            <ul className={ulClass}>
              {questions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Us</h3>

            <p>
              Whether you need one tech service or a complete plan, start with a
              conversation. Call{" "}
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
              . Tell us your problem, and we will recommend a practical next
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
              currentSlug="/moradabad/best-tech-services-in-moradabad"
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