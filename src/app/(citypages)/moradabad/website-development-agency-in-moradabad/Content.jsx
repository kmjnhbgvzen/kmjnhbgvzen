import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";

const signs = [
  "Your site takes more than a few seconds to open on a phone",
  "Text and buttons are hard to read on a small screen",
  "Visitors come but rarely call, message or fill the form",
  "You are embarrassed to share the link with new customers",
  "Your website looks very different from your competitors",
  "Services or prices on the site are out of date",
  "You cannot update content without calling a developer",
  "Your site does not appear when people search for your services",
  "Your design looks old compared with your real business quality",
];

const blueprint = [
  { label: "Home page:", text: "In a few seconds, it should tell visitors who you are, what you offer and what to do next. It leads to your best services and shows trust signals such as client logos and feedback." },
  { label: "Services or products pages:", text: "Each important service or product deserves its own page with clear benefits, answers to common questions and a visible call to action. This also helps search visibility." },
  { label: "About page:", text: "People buy from people. Share your story, experience and values in a simple, honest way." },
  { label: "Portfolio or case studies:", text: "Show real work. Photos, short descriptions and outcomes help new customers trust you." },
  { label: "Contact page:", text: "Include phone, WhatsApp, email, address, a simple form and a map. Remove any step that is not needed." },
  { label: "Blog or resources:", text: "Helpful articles answer customer questions, build trust and bring search visitors." },
  { label: "Landing pages:", text: "For ads and offers, use a focused page with one message and one action." },
  { label: "Legal and trust pages:", text: "Privacy policy, terms and clear business details show professionalism." },
];

const briefPoints = [
  "What is the main goal: calls, enquiries, bookings, online orders or brand credibility?",
  "Who are your ideal customers, and what do they usually ask before buying?",
  "Which three websites do you like, and why?",
  "Which pages and features are essential on day one?",
  "Do you already have a logo, photos and written content?",
  "Which tools must the website connect with, such as payment or messaging?",
  "Who will approve work, and how quickly?",
  "What date would you like to go live?",
];

const mistakes = [
  "Choosing design before goals",
  "Hiding contact details or making forms too long",
  "Using large, uncompressed images that slow the site",
  "Writing about the company instead of the customer problem",
  "Ignoring mobile users",
  "Launching without tracking",
  "Forgetting about security, backups and updates",
  "Not owning your domain and hosting access",
  "Treating the launch as the finish line instead of the start",
];

const first90 = [
  { label: "Days 1 to 30: Watch and fix.", text: "We check how visitors behave, test forms and calls, and fix small issues." },
  { label: "Days 31 to 60: Improve.", text: "Using real data, we refine headlines, buttons, page order and content where visitors hesitate." },
  { label: "Days 61 to 90: Grow.", text: "We add new pages, content or campaigns that bring more of the right visitors." },
];

const chooseChecks = [
  "Open the real websites a company has built, and test them on your phone.",
  "Ask who will actually work on your project.",
  "Request a written scope, timeline and support plan.",
  "Confirm that you will own your domain, content and files.",
  "Check that the team understands search visibility and marketing.",
  "Prefer a company that will still be available after launch.",
];

const faqs = [
  { q: "What does a website development company do?", a: "It plans, designs, builds, tests and launches your website, then supports and improves it over time." },
  { q: "How do I know if I need a new website?", a: "If your site is slow, outdated, hard to use on mobile or brings few enquiries, it likely needs work." },
  { q: "Should I redesign or rebuild?", a: "If content and structure are sound, a redesign may be enough. Otherwise, a rebuild works better. We review and advise." },
  { q: "How long does a website project take?", a: "It depends on pages and features. A discovery call gives you a realistic timeline." },
  { q: "How much does a website cost?", a: "Cost depends on type, pages, design and features. Share your needs and we will provide a written estimate." },
  { q: "Will I own my website and domain?", a: "Ownership should be agreed in writing before work starts. We discuss this during the proposal stage." },
  { q: "Do you help with SEO and marketing?", a: "Yes. We build a search-friendly base and our digital marketing team can support growth after launch." },
  { q: "Can you help after the website is live?", a: "Yes. Updates, fixes, security care and improvements can be arranged after launch." },
  { q: "How do I get started?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 to book a discovery call." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Website Development Company in Moradabad: A Practical Guide to
              Getting a Website That Works
            </h1>

            <p>
              Many business owners in Moradabad have a website, yet very few get
              regular enquiries from it. The reason is rarely the technology. It
              is usually planning: unclear goals, missing pages, slow loading or
              no clear next step for the visitor. Zentrix Infotech is a website
              development company in Moradabad that starts with your business
              goal and builds the website backwards from it. We are based in
              Buddhi Vihar Phase 2, and we have delivered 250+ projects for 270+
              clients with a 4.7 out of 5 rating. This guide helps you
              understand what to ask for, what to avoid and how a good project
              runs from first call to growth.
            </p>

            <h3 className={h3Class}>Signs You Need a New or Better Website</h3>

            <p>Check how many of these sound familiar.</p>

            <ul className={ulClass}>
              {signs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If three or more apply, a redesign or a fresh build is likely to
              pay for itself.
            </p>

            <h3 className={h3Class}>What Moradabad Customers Expect Today</h3>

            <p>
              Customers have become used to quick, simple online experiences.
              They expect to find your phone number and WhatsApp button without
              searching. They expect real photos, clear descriptions and proof
              that others trust you. They expect the page to open quickly, even
              on a basic phone and a slow connection.
            </p>

            <p>
              For business buyers and exporters, expectations are higher still.
              They look for a professional catalogue, clear product details,
              certifications where relevant, and an easy way to request a
              quotation. Your website often decides whether they contact you or
              move on.
            </p>

            <h3 className={h3Class}>A Page-by-Page Blueprint</h3>

            <p>
              Here is how we think about the pages most business websites need.
            </p>

            <ul className={ulClass}>
              {blueprint.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Redesign or Rebuild?</h3>

            <p>
              Not every website needs to be thrown away. A redesign suits sites
              where the content and structure are sound, but the look, speed or
              mobile experience is weak. A rebuild suits sites that are hard to
              update, badly structured, insecure or limited in features.
            </p>

            <p>
              We review your current site first and tell you honestly which path
              makes sense. Sometimes a focused set of improvements delivers most
              of the benefit at a lower effort.
            </p>

            <h3 className={h3Class}>How to Brief a Website Developer</h3>

            <p>
              A clear brief saves time and money. Prepare short answers to these
              points.
            </p>

            <ul className={ulClass}>
              {briefPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Even rough answers help us plan accurately and avoid surprises
              later.
            </p>

            <h3 className={h3Class}>Common Website Mistakes We Help You Avoid</h3>

            <ul className={ulClass}>
              {mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Our Approach</h3>

            <p>
              We follow a simple promise: strategise, execute and grow. We
              combine strategy, creativity, technology and data. Our UI/UX
              designers shape clear journeys, our developers build fast and
              responsive pages, and our digital marketing team helps you attract
              visitors once the site is live. Our cloud services support
              reliable hosting and growth. Because these skills sit in one
              company, you avoid delays caused by passing work between separate
              vendors.
            </p>

            <h3 className={h3Class}>The First 90 Days After Launch</h3>

            <ul className={ulClass}>
              {first90.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              This steady approach turns your website into an asset that
              improves with time.
            </p>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our portfolio includes The Buyzaar Mart, PS Decor, Vasterior,
              Alluring Glimpses, KDEDU and HerbsFox. Alluring Glimpses shared
              that its site reflects its style and is easy for clients to
              navigate. Herbsfox said its site is clean, well organised and
              suits its natural products business. Kdedu.in noted that students
              and faculty can reach essential resources easily. Southern Palate
              said customers find its spice e-commerce site easy to browse and
              order from.
            </p>

            <h3 className={h3Class}>
              How to Choose a Website Development Company in Moradabad
            </h3>

            <ul className={ulClass}>
              {chooseChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Our Website Team</h3>

            <p>
              Ready to plan a website that works as hard as you do? Visit us at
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
              . Share your goal, and we will suggest a practical first step.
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
              currentSlug="/website-development-company-in-moradabad"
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