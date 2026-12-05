import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";

const serviceCosts = [
  { label: "Web development:", text: "The number of pages, the type of website (business, catalogue or e-commerce), custom features, content preparation and mobile responsiveness all change the effort." },
  { label: "UI/UX design:", text: "Costs rise with the number of screens, the level of custom design, user research and the number of review rounds." },
  { label: "Software development:", text: "Features, user roles, reports, data volume, security and integrations with other tools are the main drivers. A focused first version costs far less than a full system." },
  { label: "Mobile app development:", text: "Choosing Android, iOS or both, native or cross-platform, plus backend needs and app store preparation, affect the budget." },
  { label: "Cloud solutions:", text: "Hosting needs, expected traffic, backups, security setup and migration work shape both setup and monthly costs." },
  { label: "Digital marketing:", text: "The channels you choose, the level of content and creative work, and your separate advertising budget determine the total." },
];

const oneTimeCosts = [
  "Planning and discovery",
  "Design work",
  "Development and testing",
  "Setup and launch",
  "Training for your team",
];

const recurringCosts = [
  "Domain name and hosting renewals",
  "Cloud or server charges",
  "Maintenance, updates and security care",
  "Paid tools or licences used by your system",
  "Support for fixes and small changes",
  "Marketing and advertising spend",
];

const factors = [
  "What problem should the system solve?",
  "Who will use it: customers, staff, dealers or all of them?",
  "How many different user types need separate access?",
  "Which features are must-have and which can wait?",
  "Do you need payments, delivery tracking, reports or notifications?",
  "Must it connect with software you already use?",
  "How many devices and screen sizes must it support?",
  "Do you already have content, product data and images?",
  "How fast do you need the first version?",
  "What kind of support do you expect after launch?",
];

const hiddenCosts = [
  { label: "Content and images:", text: "Who prepares text, photos and product data?" },
  { label: "Revisions:", text: "How many rounds of changes are covered?" },
  { label: "Hosting and domain:", text: "Are they included, and who owns them?" },
  { label: "Security and backups:", text: "Are they part of the plan or an add-on?" },
  { label: "Third-party tools:", text: "Are paid plugins, licences or services counted?" },
  { label: "Training:", text: "Will your staff be shown how to use the system?" },
  { label: "Post-launch fixes:", text: "What happens if something breaks a month later?" },
  { label: "New features:", text: "How are later additions priced?" },
];

const worksheet = [
  "The single most important business result I want from this project",
  "The features I must have in the first version",
  "The features I can add later",
  "The amount I am comfortable spending on the first release",
  "The monthly amount I can set aside for hosting, support and improvements",
  "The date by which I need the system live",
];

const compareItems = [
  { label: "Scope:", text: "Are the features listed in detail, or described in one vague line?" },
  { label: "Timeline:", text: "Is there a realistic schedule with review points?" },
  { label: "Ownership:", text: "Will you own the source code, design files, domain and data?" },
  { label: "Support:", text: "Is post-launch help included, and for how long?" },
  { label: "Payment plan:", text: "Are payments linked to clear stages of work?" },
  { label: "Experience:", text: "Can the provider show real projects and client feedback?" },
];

const smartWays = [
  { label: "Start with a focused first version.", text: "Solve your biggest problem first, then add features based on real use." },
  { label: "Set priorities.", text: "Separate needs from wishes, and keep wishes for a later phase." },
  { label: "Prepare your content early.", text: "Delays in text, images and approvals add time and cost." },
  { label: "Reuse proven designs and structures", text: "where a fully custom design adds little value." },
  { label: "Choose one team for several services.", text: "Using one partner for design, development and marketing reduces coordination effort and repeated explanations." },
  { label: "Plan maintenance from the start.", text: "Small regular care is cheaper than emergency repair." },
];

const faqs = [
  { q: "How much do IT services cost in Moradabad?", a: "It depends on scope, features, users and support. A short discovery call lets us give you a realistic written estimate." },
  { q: "Why do quotes differ so much between companies?", a: "Quotes differ because of scope, quality, experience and what is included, such as support, hosting and revisions." },
  { q: "Are there monthly costs after launch?", a: "Usually yes. Hosting, domain renewals, maintenance, tools and support are common recurring costs." },
  { q: "Can I start with a small budget?", a: "Yes. We can build a focused first version and add features later as your business grows." },
  { q: "What affects website development cost the most?", a: "Number of pages, website type, custom features, integrations and content preparation affect cost the most." },
  { q: "How can I avoid hidden charges?", a: "Ask for a written scope that lists revisions, hosting, content, support and ownership before work begins." },
  { q: "Do you offer fixed-price projects?", a: "Pricing models depend on the project. We explain the options clearly in the proposal." },
  { q: "Will I own my website or software?", a: "Ownership should be agreed in writing before work starts. We discuss this during the proposal stage." },
  { q: "How do I get a quote?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 with your requirement, and we will send a written quote." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Moradabad IT Services Cost: What You Pay For and How to Plan Your
              Budget
            </h1>

            <p>
              One of the first questions every business owner asks is simple:
              how much will IT services cost? The honest answer is that it
              depends on what you need, how big the project is and how long you
              want the system to last. This guide explains how IT services cost
              in Moradabad is decided, which costs are one-time and which
              repeat, where hidden costs appear, and how to compare quotes
              fairly. Zentrix Infotech, based in Buddhi Vihar Phase 2,
              Moradabad, has delivered 250+ projects for 270+ clients and holds
              a 4.7 out of 5 rating. We prefer clear, written estimates over
              vague promises, and this page shows you how to read any estimate
              with confidence.
            </p>

            <h3 className={h3Class}>
              Why There Is No Single Price for IT Services
            </h3>

            <p>
              Two businesses can ask for a website and receive very different
              quotes. One needs five simple pages. The other needs a product
              catalogue, online payments, a customer login and a connection to
              billing software. The work, the time and the skills required are
              not the same, so the price cannot be the same.
            </p>

            <p>
              IT services cost depends on scope, complexity, number of users,
              design effort, integrations, security needs and the support you
              want after launch. Anyone who quotes a fixed price without asking
              about these points is guessing, and a guess often turns into extra
              charges later. That is why we recommend a short discovery
              conversation before any number is shared.
            </p>

            <h3 className={h3Class}>Cost by Type of IT Service</h3>

            <p>
              Each service has its own cost shape. Here is what usually drives
              the price for the services we offer.
            </p>

            <ul className={ulClass}>
              {serviceCosts.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>One-Time Costs and Recurring Costs</h3>

            <p>
              Many owners compare only the first invoice and forget what comes
              after. A fair budget separates the two.
            </p>

            <p>One-time costs usually include:</p>

            <ul className={ulClass}>
              {oneTimeCosts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>Recurring costs usually include:</p>

            <ul className={ulClass}>
              {recurringCosts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              When you plan for both, there are no unpleasant surprises in the
              second year.
            </p>

            <h3 className={h3Class}>Main Factors That Change the Cost</h3>

            <p>
              Use this checklist when you describe your project to any provider.
              The more clearly you answer these points, the more accurate your
              quote will be.
            </p>

            <ul className={ulClass}>
              {factors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Hidden Costs to Watch For</h3>

            <p>
              A low quote can become expensive if important items are left out.
              Ask whether the following are included.
            </p>

            <ul className={ulClass}>
              {hiddenCosts.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>A Simple Budget Worksheet</h3>

            <p>
              Before you request quotes, write down answers to these prompts.
              They take ten minutes and make every conversation more productive.
            </p>

            <ul className={ulClass}>
              {worksheet.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              With these points ready, a provider can suggest a phased plan that
              fits your limits instead of pushing a package you do not need.
            </p>

            <h3 className={h3Class}>How to Compare IT Quotes Fairly</h3>

            <p>
              Do not compare quotes by the final number alone. Compare what sits
              behind the number.
            </p>

            <ul className={ulClass}>
              {compareItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              A slightly higher quote with clear scope often costs less in the
              end than a low quote full of gaps.
            </p>

            <h3 className={h3Class}>Smart Ways to Keep IT Costs Sensible</h3>

            <p>You can control cost without lowering quality.</p>

            <ul className={ulClass}>
              {smartWays.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Thinking in Terms of Value</h3>

            <p>
              Cost matters, but value matters more. A simple way to check value
              is to estimate what the system should bring or save each month.
              For example, think about the extra enquiries a better website
              could generate, the staff hours a billing tool could save, or the
              errors a better process could prevent. Compare that monthly
              benefit with the total cost over a year or two. If the benefit is
              clearly larger, the investment makes sense. If it is not, reduce
              the scope and begin smaller.
            </p>

            <h3 className={h3Class}>Payments and Agreements</h3>

            <p>
              We suggest that any IT agreement states the scope, timeline,
              payment stages, ownership terms and support arrangements in
              writing. Payment linked to completed stages keeps both sides
              comfortable and projects on track. We are happy to explain these
              points openly during the proposal stage.
            </p>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our portfolio includes The Buyzaar Mart, KDEDU, HerbsFox, PS
              Decor, Vasterior and Alluring Glimpses. Client feedback reflects
              the value of clear planning. Jigyasa Hospital shared that its
              website is clean, professional and makes appointment booking easy,
              with a steady rise in patient enquiries. Ahlawat Pharmacy said its
              online presence grew from almost nothing to steady orders and
              footfall. Kairvi Fort Resort noted a boost in bookings during peak
              seasons after its website and campaigns went live.
            </p>

            <h3 className={h3Class}>Get a Clear Written Quote</h3>

            <p>
              If you want to understand the cost of your IT project, speak with
              us. Visit 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh
              244001, call{" "}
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
              . Share your requirement and we will respond with a practical plan
              and a written estimate.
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
              currentSlug="/it-services-cost-in-moradabad"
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