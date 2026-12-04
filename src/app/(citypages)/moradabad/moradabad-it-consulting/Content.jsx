import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const consultingQuestions = [
  "What are you trying to achieve?",
  "What technology do you have today, and how well does it work?",
  "Where are you losing time, customers or money?",
  "What should be fixed, replaced, built or left alone?",
  "In what order should changes happen, and what will each step need?",
];

const signs = [
  "You are planning a new website, app or software but are unsure what to build first",
  "Your website is slow, outdated or does not bring enquiries",
  "You rely on spreadsheets, notebooks or WhatsApp for orders and records",
  "Different tools do not talk to each other, so staff enter the same data twice",
  "You have received quotes that differ wildly and cannot tell which is sensible",
  "A previous developer left, and nobody fully understands the system",
  "You have security worries but no idea where to start",
  "You want to grow, but technology feels like a bottleneck",
  "You are spending on marketing but cannot tell whether the website converts",
];

const coverage = [
  { title: "Website and Digital Presence Review", text: "We look at how your website loads, how it appears on phones, whether visitors can find what they need, and whether it supports enquiries or sales. We also check basic search visibility and how your business appears online." },
  { title: "Software and Process Review", text: "We map how orders, billing, stock, customers and reporting currently work. Often the biggest gains come from fixing one painful process, not replacing everything." },
  { title: "Mobile App Feasibility", text: "Before building an app, we help you decide whether your customers will really install and use it, or whether a mobile-friendly website would serve you better for now." },
  { title: "Cloud and Hosting Review", text: "We check where your website and systems are hosted, how reliable they are, how backups work and what happens if something fails." },
  { title: "Security and Backup Basics", text: "We review practical protections such as updates, secure logins, backups and protected forms, and flag weak spots in plain language." },
  { title: "Digital Marketing Alignment", text: "We check whether your website, search presence and campaigns support each other, so marketing spend is not wasted on a site that cannot convert visitors." },
];

const steps = [
  { label: "Step 1: Discovery call.", text: "We learn about your business, customers, team and goals. We ask about what is working and what is not." },
  { label: "Step 2: Information gathering.", text: "We review your website, tools, accounts and processes, and talk to the people who use them daily where useful." },
  { label: "Step 3: Assessment.", text: "We evaluate what we found against your goals, noting risks, gaps and quick wins." },
  { label: "Step 4: Options.", text: "We present realistic choices, such as fix, rebuild, replace or wait, with the reasoning behind each." },
  { label: "Step 5: Roadmap.", text: "We recommend priorities in a sensible order, with what each step involves." },
  { label: "Step 6: Walkthrough.", text: "We explain the findings in plain language and answer your questions, so your whole team understands the plan." },
];

const checklist = [
  "Does our website load quickly on a phone?",
  "Can customers find our phone number and WhatsApp button within seconds?",
  "Do we appear when someone searches for our business name?",
  "Do we know who owns our domain, hosting and website files?",
  "Do we have regular backups of our website and important data?",
  "Are our orders, billing and stock tracked in one reliable place?",
  "Can our team update website content without calling a developer?",
  "Do we measure how many enquiries our website generates?",
  "Do our website and marketing support the same goals?",
  "Do we have a written plan for technology over the next year?",
];

const buildBuyFix = [
  { label: "Fix", text: "when the existing website or software is basically sound but has specific problems, such as speed, design or a missing feature. Fixing is usually quicker and lower risk." },
  { label: "Buy ready-made", text: "when a standard tool already does what you need and your processes are not unusual. Ready-made tools can be a sensible, fast option for common needs." },
  { label: "Build custom", text: "when your process is unique, ready-made tools force awkward workarounds, or you need full control over features and data. Custom software costs more thought upfront but can fit your business exactly." },
  { label: "Wait", text: "when the problem is not yet important enough, or when you first need to simplify the process itself. Sometimes the best technology advice is not to buy technology yet." },
];

const deliverables = [
  "A clear summary of your current technology situation in plain language",
  "A list of priorities, ranked by impact and effort",
  "Recommended options for each major decision, with reasons",
  "A step-by-step roadmap you can follow, with or without us",
  "Risks highlighted, such as security gaps, single points of failure or unclear ownership",
  "Questions to ask any vendor, so you can evaluate quotes confidently",
];

const whyItems = [
  { label: "Delivery experience behind the advice.", text: "Our homepage shows 250+ projects and 270+ clients, with a 4.7/5 rating." },
  { label: "Cross-sector exposure.", text: "Our portfolio and client feedback span healthcare, retail, education, interiors, events and hospitality, including The Buyzaar Mart, HerbsFox, PS Decor, Vasterior, Alluring Glimpses and Kamla Devi Group of Institutions." },
  { label: "A real local office.", text: "We are at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001, with a second office listed in Ghaziabad." },
  { label: "Plain language and written scope.", text: "You know what we will do, what you will receive and what is outside the engagement." },
  { label: "Honest advice.", text: "We will tell you what can wait, and we do not promise results nobody can guarantee." },
];

const faqs = [
  { q: "What is IT consulting?", a: "It is independent, practical advice on how technology should support your business, ending in a clear plan." },
  { q: "Who needs IT consulting in Moradabad?", a: "Any business unsure what to build, fix or buy, from startups to established traders and manufacturers." },
  { q: "What does Zentrix Infotech review?", a: "Websites, software processes, app ideas, cloud hosting, security basics and digital marketing alignment." },
  { q: "Will I get a written plan?", a: "Yes. You receive findings, ranked priorities, options and a step-by-step roadmap." },
  { q: "Do I have to hire you to build afterwards?", a: "No. The plan is yours, and you can implement it with any provider or your own team." },
  { q: "How long does a consulting engagement take?", a: "It depends on scope. We confirm the timeline in writing before starting." },
  { q: "Is the first conversation free?", a: "Contact us and we will confirm the details for your requirement." },
  { q: "Can consulting help if I already have a website?", a: "Yes. We review speed, design, search visibility and conversion, then recommend fixes or a rebuild." },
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
              IT Consulting in Moradabad: Clear Technology Decisions for Your
              Business
            </h1>

            <p>
              Technology choices can be confusing. Should you rebuild the
              website or fix it? Is a mobile app worth it, or would a
              mobile-friendly site do? Should you buy ready-made software or
              build something custom? Is your hosting the reason the site keeps
              slowing down? Every vendor will have an answer, and most answers
              will involve buying what that vendor sells.
            </p>

            <p>
              IT consulting exists to give you an independent, practical view
              before you commit money and time. This page explains what IT
              consulting in Moradabad involves, the signs that you could benefit
              from it, how a typical engagement works, what you should receive at
              the end, and how Zentrix Infotech approaches consulting from our
              office in Buddhi Vihar.
            </p>

            <h3 className={h3Class}>What Is IT Consulting?</h3>

            <p>
              IT consulting is structured advice about how technology should
              support your business. Instead of starting with a product, it
              starts with questions:
            </p>

            <ul className={ulClass}>
              {consultingQuestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              The result is not a pile of jargon. It is a clear picture of where
              you stand and a practical plan for where to go next. Consulting
              can stand alone, or it can lead into implementation if you decide
              to go ahead.
            </p>

            <h3 className={h3Class}>
              Signs Your Business Could Benefit from IT Consulting
            </h3>

            <p>
              You do not need to be a large company. Consider consulting if any
              of these sound familiar:
            </p>

            <ul className={ulClass}>
              {signs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If you recognise two or three of these, a short consulting
              engagement will likely save time and avoid costly mistakes.
            </p>

            <h3 className={h3Class}>What Our IT Consulting Covers</h3>

            <p>
              Zentrix Infotech works across six areas, so our advice is grounded
              in practical delivery experience: web development, UI/UX design,
              mobile apps, software development, cloud solutions and digital
              marketing. Consulting typically touches one or more of these.
            </p>

            {coverage.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>How an IT Consulting Engagement Works</h3>

            <p>
              A good engagement is structured, focused and ends with something
              you can act on.
            </p>

            <ul className={ulClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              The scope and timeline depend on your business and are agreed in
              writing before work starts.
            </p>

            <h3 className={h3Class}>A Simple Digital Readiness Checklist</h3>

            <p>
              Before a consulting call, you can quickly check where you stand.
              Answer yes or no:
            </p>

            <ul className={ulClass}>
              {checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If you answered no to several, consulting can bring clarity
              quickly.
            </p>

            <h3 className={h3Class}>
              Build, Buy or Fix: The Question Consulting Answers
            </h3>

            <p>Many technology problems come down to this choice.</p>

            <ul className={ulClass}>
              {buildBuyFix.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              An honest consultant will tell you which applies, even when the
              answer is the smaller or simpler option.
            </p>

            <h3 className={h3Class}>What You Should Receive at the End</h3>

            <p>
              A consulting engagement should leave you with tangible outcomes,
              not just a conversation. Typically that means:
            </p>

            <ul className={ulClass}>
              {deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              The plan should be yours to keep. You are free to implement it
              with us, with your own team or with another provider.
            </p>

            <h3 className={h3Class}>
              Consultant vs Implementer: Why It Helps to Have Both
            </h3>

            <p>
              Some consultants only advise and never build, which can leave a
              gap between recommendation and reality. Others only build, which
              can leave you with a solution that reflects what they sell. A team
              that does both can give advice grounded in what is actually
              practical to deliver in Moradabad businesses, while still being
              honest when the right answer is simple.
            </p>

            <p>
              At Zentrix Infotech, consulting leads naturally into delivery if
              you want it, but there is no obligation. Our aim is that you make
              a well-informed decision, whoever builds it.
            </p>

            <h3 className={h3Class}>Moradabad Business Situations We Often See</h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses</strong> often need
                a stronger online catalogue, better enquiry handling for
                overseas buyers and improved search visibility. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                covers this in detail.
              </li>
              <li>
                <strong>Manufacturers and traders</strong> often rely on manual
                records. Consulting can identify the first process worth
                digitising, such as orders, stock or payment tracking.
              </li>
              <li>
                <strong>Hospitals, clinics and pharmacies</strong> often need
                smoother appointment or enquiry flows and stronger local
                presence. Dr. C.P. Singh of Jigyasa Hospital describes a clean,
                professional website with easy appointment booking and a
                consistent rise in patient enquiries through Google and social
                media.
              </li>
              <li>
                <strong>Schools and colleges</strong> often need clearer,
                easier-to-update websites for students, parents and faculty.
              </li>
              <li>
                <strong>Retailers and local services</strong> often want online
                ordering, faster mobile pages and better local visibility.
              </li>
              <li>
                <strong>Startups</strong> often need help deciding what to
                build first and what to postpone.
              </li>
            </ul>

            <h3 className={h3Class}>Why Businesses Talk to Zentrix Infotech</h3>

            <ul className={ulClass}>
              {whyItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Book a Consultation</h3>

            <p>
              If you want clarity before you spend, start with a conversation.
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
              </a>
              . Tell us what you are trying to achieve, and we will suggest the
              most useful next step.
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
              currentSlug="/it-consulting-moradabad"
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