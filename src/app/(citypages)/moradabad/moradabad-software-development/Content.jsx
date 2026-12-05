import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const services = [
  { label: "Custom business software:", text: "Systems built around your exact workflow, such as order tracking, inventory, billing, staff management and approvals." },
  { label: "Web applications and portals:", text: "Browser-based tools for customers, dealers, students, patients or staff, accessible from any device." },
  { label: "Mobile apps for Android and iOS:", text: "Native and cross-platform apps that give your customers or field team a smooth experience on the phone." },
  { label: "E-commerce and order management:", text: "Online stores and back-end systems that connect catalogues, payments, delivery and customer records." },
  { label: "Dashboards and reporting:", text: "Clear screens that turn daily data into sales, stock and performance reports you can read in minutes." },
  { label: "Integration and automation:", text: "Connecting the tools you already use so data moves automatically instead of being typed twice." },
  { label: "Cloud deployment:", text: "Scalable and secure hosting that keeps your software fast, available and easy to grow." },
  { label: "UI/UX design:", text: "Clean, simple interfaces so your staff and customers learn the system quickly and use it with confidence." },
];

const steps = [
  { label: "Discovery call:", text: "We listen to your goals, your current process and your biggest daily headaches. This shapes everything that follows." },
  { label: "Planning and scope:", text: "We list features, users and priorities, then separate must-have items from nice-to-have ideas so the first release stays focused." },
  { label: "Design:", text: "Our UI/UX team prepares screens and flows for your review, so you see how the software will look and behave before development starts." },
  { label: "Development:", text: "Our developers build the software in stages, with regular updates so you can test progress and give feedback early." },
  { label: "Testing:", text: "We check every feature on different devices and screen sizes, fix issues and confirm the software works with real business data." },
  { label: "Launch and support:", text: "We deploy the software, train your team where needed and stay available for fixes, improvements and new features." },
];

const industries = [
  { label: "Exporters and handicraft businesses:", text: "Product catalogues, buyer enquiry management, quotation tracking, shipment status and clear records for repeat international buyers." },
  { label: "Hospitals and clinics:", text: "Appointment booking, patient records, reminders, billing and simple reports for doctors and administrators." },
  { label: "Schools and colleges:", text: "Admission handling, attendance, fee tracking, student and parent portals, and easy access to notices and resources." },
  { label: "Retail and distribution:", text: "Billing, stock control, supplier records, delivery tracking and multi-store reports for owners." },
  { label: "Real estate and service companies:", text: "Lead management, site visit scheduling, follow-up reminders and customer history in one place." },
];

const partnerChecks = [
  "Ask to see real projects and speak to past clients.",
  "Make sure the team asks about your business, not only your feature list.",
  "Request a clear scope, timeline and payment plan in writing.",
  "Confirm who owns the code and data once the project ends.",
  "Ask what support is available after launch.",
  "Prefer a partner that can also handle design, hosting and marketing, so you do not manage several vendors.",
];

const faqs = [
  { q: "What does software development in Moradabad include?", a: "It covers planning, design, coding, testing, launch and support for custom software, web applications and mobile apps." },
  { q: "Can small businesses afford custom software?", a: "Yes. We can begin with one core feature and add more as your business grows, which keeps the first investment manageable." },
  { q: "How long does a software project take?", a: "It depends on features and complexity. A short discovery call gives you a realistic timeline for your project." },
  { q: "How much does custom software cost?", a: "Cost depends on scope, number of users, integrations and design needs. Share your requirement and we will give a written quote." },
  { q: "Do you build Android and iOS apps?", a: "Yes. We build native and cross-platform mobile apps for both Android and iOS." },
  { q: "Will I own the software after it is built?", a: "Ownership terms should be agreed in writing before work starts. We discuss this clearly during the proposal stage." },
  { q: "Do you provide support after launch?", a: "Yes. Ongoing maintenance, fixes and new features can be arranged after your software goes live." },
  { q: "Can you work with businesses outside Moradabad?", a: "Yes. We work with clients through calls and online meetings, and we have offices in Moradabad and Ghaziabad." },
  { q: "How do I get started?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 to book a discovery call." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Software Development in Moradabad: From Idea to Launch With
              Zentrix Infotech
            </h1>

            <p>
              Software development in Moradabad has moved from a nice-to-have
              to a daily business need. Exporters track orders in scattered
              sheets, clinics juggle appointments on paper, schools chase fee
              records, and growing shops lose hours to manual billing. Zentrix
              Infotech, based in Buddhi Vihar Phase 2, Moradabad, builds custom
              software that replaces these slow routines with simple, reliable
              systems your team can actually use. With 250+ projects delivered,
              270+ clients served and a 4.7 out of 5 rating, we bring a
              practical, business-first approach to every build.
            </p>

            <h3 className={h3Class}>
              Why Moradabad Businesses Need Custom Software
            </h3>

            <p>
              Moradabad is known for brassware and handicraft exports, but the
              city also has a busy mix of manufacturers, hospitals, colleges,
              retailers, builders and service companies. Most of them started
              with spreadsheets, notebooks and messaging apps. That works for a
              while. Then orders grow, staff increase, and small errors begin to
              cost real money.
            </p>

            <p>
              Ready-made tools solve part of the problem, but they force you to
              change your process to fit the tool. Custom software does the
              opposite. It follows the way your business already works and
              removes the steps that waste time. The result is fewer mistakes,
              faster work, clearer reports and a team that spends more time on
              customers and less time on paperwork.
            </p>

            <h3 className={h3Class}>
              Software Development Services We Offer in Moradabad
            </h3>

            <p>
              Whether you need one focused tool or a complete system, we cover
              the full range of software work under one roof.
            </p>

            <ul className={ulClass}>
              {services.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>
              Our Software Development Process: Six Clear Steps
            </h3>

            <p>
              Good software is not only about code. It is about understanding
              the problem first. Our process keeps you informed at every stage.
            </p>

            <ol className={olClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>Start Small With an MVP-First Approach</h3>

            <p>
              Many business owners worry that software means a large budget and
              a long wait. It does not have to. We often recommend starting with
              a minimum viable product, or MVP. This is a first version that
              solves your single most painful problem and nothing more.
            </p>

            <p>
              For example, an exporter may begin with an enquiry and order
              tracker. A clinic may start with appointment booking and patient
              reminders. A retailer may start with billing and stock. Once your
              team uses the first version and trusts it, we add the next feature
              based on real feedback rather than guesswork.
            </p>

            <p>
              This approach lowers risk, gets you results sooner and keeps the
              final system close to what your business truly needs.
            </p>

            <h3 className={h3Class}>Software for Moradabad Industries</h3>

            <p>
              Every industry has its own rhythm. Here is how custom software can
              help the sectors that matter most in and around Moradabad.
            </p>

            <ul className={ulClass}>
              {industries.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              If your business does not fit these examples, that is fine. Most
              of our software work begins with a conversation about a problem
              that is unique to the client.
            </p>

            <h3 className={h3Class}>
              Security, Ownership and Ongoing Support
            </h3>

            <p>
              Software holds your orders, customer details and financial
              records, so protection matters. We plan for secure logins,
              role-based access so staff see only what they need, regular
              backups and safe hosting from the start of every project.
            </p>

            <p>
              Ownership should also be clear. Before work begins, agree in
              writing who owns the source code, the design files and the data,
              and how future updates will be handled. We are happy to discuss
              these terms openly during the proposal stage.
            </p>

            <p>
              After launch, software needs care. Browsers change, business rules
              evolve and new ideas appear. Our support options help you fix
              issues quickly and add features as your company grows, so your
              software never becomes outdated.
            </p>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our portfolio shows the range of businesses we support. We have
              built platforms for The Buyzaar Mart, a retail franchise brand
              with multi-category ordering, delivery management and franchise
              operations. We have worked with PS Decor, a wedding and event
              design platform, and with interior studios such as Vasterior and
              Alluring Glimpses. Our work also includes KDEDU, an education
              platform for a group of institutions, and HerbsFox, an online
              marketplace for herbs and spices.
            </p>

            <p>
              Client feedback reflects the same focus on usability. Jigyasa
              Hospital shared that its website is clean, professional and makes
              appointment booking easy, with a steady rise in patient enquiries
              through Google and social media. Ahlawat Pharmacy shared that its
              online presence grew from almost nothing to steady orders and
              footfall. These are the kinds of practical outcomes we aim for in
              every project.
            </p>

            <h3 className={h3Class}>
              How to Choose a Software Development Partner in Moradabad
            </h3>

            <p>Before you sign with any company, check a few simple points.</p>

            <ul className={ulClass}>
              {partnerChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              A local partner also means easy meetings, quick understanding of
              your market and faster support when something needs attention.
            </p>

            <h3 className={h3Class}>Talk to Our Moradabad Software Team</h3>

            <p>
              If you are planning new software or want to improve a tool that no
              longer fits your business, we would be glad to help. Visit us at
              12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001, call{" "}
              <a href="tel:+917248800839" className={linkClass}>
                +91 72488 00839
              </a>
              , message us on WhatsApp at{" "}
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
              . Tell us your problem, and we will suggest a practical first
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
              currentSlug="/software-development-moradabad"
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