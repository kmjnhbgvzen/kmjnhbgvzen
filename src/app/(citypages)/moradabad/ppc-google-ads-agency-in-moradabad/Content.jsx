import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const campaignTypes = [
  { title: "Search campaigns", text: "Text ads that appear when people search for your services or products. These capture people with clear intent and are usually the first campaign we build." },
  { title: "Local and call-focused campaigns", text: "Ads designed to bring phone calls, direction requests and store visits, helpful for clinics, dealers, showrooms, institutes and service businesses." },
  { title: "Display and remarketing campaigns", text: "Visual ads that follow people who visited your site but did not enquire, gently reminding them to return." },
  { title: "Product and catalogue campaigns", text: "For online sellers, product-focused ads can show items directly in search where suitable." },
  { title: "Launch and event campaigns", text: "Short, focused bursts for openings, admissions, sales and seasonal offers." },
];

const accountStructure = [
  { label: "Campaigns by goal:", text: "Separate campaigns for each service or business goal, so budgets can be set clearly." },
  { label: "Ad groups by theme:", text: "Each group contains closely related keywords and matching ads, so the message fits the search." },
  { label: "Multiple ad versions:", text: "We test different headlines and descriptions to learn what people respond to." },
  { label: "Extensions:", text: "Call buttons, location details, links and extra information make ads larger and more useful." },
  { label: "Location and schedule:", text: "Ads are shown in chosen areas and at times when your team can respond." },
];

const keywordPoints = [
  { label: "Intent first:", text: "Someone searching for a service near me is closer to buying than someone searching for general information. We prioritise high-intent terms." },
  { label: "Local language:", text: "Moradabad customers search in English, Hindi and a mix of both. We research the words your buyers actually use." },
  { label: "Negative keywords:", text: "We block irrelevant searches, such as jobs, free offers or unrelated products, so you do not pay for clicks that cannot become customers." },
  { label: "Match control:", text: "We use keyword match types carefully to balance reach and relevance." },
  { label: "Regular review:", text: "We read the real search terms that triggered your ads and keep refining the list." },
];

const budgetPrinciples = [
  "Start with a budget you are comfortable testing, not one stretched to the limit.",
  "Focus spending on the best-performing campaigns and keywords.",
  "Pause what wastes money, quickly.",
  "Match the schedule to your ability to answer calls and messages.",
  "Increase budget only when results justify it.",
];

const first90 = [
  { label: "Days 1 to 10: Plan and set up.", text: "We study your business, competitors and customers, choose keywords, write ads, prepare landing pages and install tracking." },
  { label: "Days 11 to 30: Launch and learn.", text: "Campaigns go live. We watch search terms, adjust bids, add negative keywords and improve ads based on real clicks." },
  { label: "Days 31 to 60: Optimise.", text: "We improve the best campaigns, test new messages and fix weak spots in landing pages." },
  { label: "Days 61 to 90: Scale carefully.", text: "We expand into new areas, keywords or campaign types where results are strong, and share a full report with next steps." },
];

const industries = [
  { label: "Exporters and manufacturers:", text: "Ads aimed at buyers searching for specific products, supported by a professional catalogue and enquiry form." },
  { label: "Hospitals and clinics:", text: "Local search and call campaigns, with accurate, careful messaging that follows advertising policies and respects patient privacy." },
  { label: "Real estate and builders:", text: "Project lead campaigns, location targeting and site visit booking." },
  { label: "Retail and dealers:", text: "Local ads, offers and campaigns that reach new dealers and customers." },
  { label: "Schools and coaching institutes:", text: "Admission campaigns timed for enrolment seasons." },
  { label: "Hospitality and events:", text: "Booking-focused ads for peak seasons." },
];

const mistakes = [
  "Sending all ads to the home page instead of a focused landing page",
  "Running without tracking",
  "Using broad keywords with no negative list",
  "Setting a budget but never reviewing search terms",
  "Showing ads when no one can answer the phone",
  "Changing everything at once, so nothing can be learned",
  "Not owning your Google Ads account",
];

const chooseChecks = [
  "Ask who will manage your account and how often it is reviewed.",
  "Insist that the Google Ads account is in your name.",
  "Ask how enquiries, not just clicks, will be tracked.",
  "Be careful of promises of guaranteed leads or top positions.",
  "Prefer an agency that can also fix your landing pages and website.",
];

const faqs = [
  { q: "What does a PPC Google Ads agency do?", a: "It plans, runs and improves paid ads on Google so your business gets more calls, forms and messages." },
  { q: "How quickly can PPC bring enquiries?", a: "Campaigns can start bringing visitors within days, though the best results come after weeks of testing and improvement." },
  { q: "How much should I spend on Google Ads?", a: "It depends on your market and goals. We suggest a testing budget first and increase it when results justify it." },
  { q: "Do you charge separately from ad spend?", a: "Yes. Ad spend goes to Google, and agency management is separate. We explain both clearly in the proposal." },
  { q: "Can you guarantee leads or top rankings?", a: "No. No honest agency can. We promise clear tracking, regular reports and steady optimisation." },
  { q: "Will I own my Google Ads account?", a: "Your account should be in your name, and we work with the access you give us." },
  { q: "Do you also create landing pages?", a: "Yes. We design and build landing pages and fix website issues so ad clicks turn into enquiries." },
  { q: "Is PPC better than SEO?", a: "They work together. PPC is faster, while SEO builds lasting visibility. Many businesses use both." },
  { q: "How do I get started?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 to discuss your campaign." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              PPC Google Ads Agency in Moradabad: Reach Customers Who Are Ready
              to Enquire
            </h1>

            <p>
              Imagine a customer in Moradabad typing what you sell into Google
              at the exact moment they need it. With pay per click advertising,
              your business can appear in front of that person right then, and
              you pay only when they click. That is the promise of PPC and
              Google Ads, and it is also why careless campaigns burn money fast.
              Zentrix Infotech is a PPC and Google Ads agency in Moradabad that
              plans campaigns around enquiries, not clicks. From our office in
              Buddhi Vihar Phase 2, we have delivered 250+ projects for 270+
              clients with a 4.7 out of 5 rating. This page explains how we
              structure, run and measure paid search so your budget works
              harder.
            </p>

            <h3 className={h3Class}>
              What PPC Is and Why It Suits Moradabad Businesses
            </h3>

            <p>
              PPC stands for pay per click. You create ads, choose who should
              see them, set a budget and pay when someone clicks. On Google,
              your ad can appear at the top of search results, in map results
              and on websites and apps across the web.
            </p>

            <p>
              PPC suits local and regional businesses for three reasons. First,
              it is fast. A campaign can start bringing visitors in days, while
              SEO builds over months. Second, it is targeted. You can choose
              areas, times, devices and search terms. Third, it is measurable.
              Calls, form fills and WhatsApp clicks can be tracked, so you know
              what each rupee of ad spend is doing.
            </p>

            <p>
              PPC works best alongside SEO and a strong website. Ads bring quick
              visibility, SEO builds lasting visibility, and a good website
              converts both.
            </p>

            <h3 className={h3Class}>Campaign Types We Plan</h3>

            {campaignTypes.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <p>
              We recommend starting with one or two campaign types and expanding
              once data shows what works.
            </p>

            <h3 className={h3Class}>How We Structure a Google Ads Account</h3>

            <p>
              A well-organised account is easier to control and improve. We
              follow a simple structure.
            </p>

            <ul className={ulClass}>
              {accountStructure.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              This structure improves relevance, which often helps lower the
              cost of each click over time.
            </p>

            <h3 className={h3Class}>Keywords: Where Most Campaigns Win or Lose</h3>

            <p>
              Choosing the right search terms matters more than almost anything
              else.
            </p>

            <ul className={ulClass}>
              {keywordPoints.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Landing Pages and Tracking</h3>

            <p>
              An ad is only the first half of the job. The page people reach
              decides whether they enquire.
            </p>

            <p>
              We create or improve landing pages with one clear message, a
              strong headline, proof such as client feedback, and obvious call
              and WhatsApp buttons. Pages must load quickly on mobile, since
              most clicks come from phones. As a web development company, we can
              build or fix these pages ourselves.
            </p>

            <p>
              Tracking is set up from day one. We measure calls, form
              submissions, WhatsApp clicks and other actions that matter to your
              business. Without tracking, you only see clicks. With tracking,
              you see enquiries and the cost of each.
            </p>

            <h3 className={h3Class}>Budget and Bidding Principles</h3>

            <p>
              There is no single right budget. It depends on your market,
              competition and goals. We follow these principles.
            </p>

            <ul className={ulClass}>
              {budgetPrinciples.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Ad spend is paid to Google, separate from agency management. We
              explain this clearly so there are no surprises.
            </p>

            <h3 className={h3Class}>Your First 90 Days</h3>

            <ul className={ulClass}>
              {first90.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>PPC for Different Businesses</h3>

            <ul className={ulClass}>
              {industries.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Reporting You Can Read</h3>

            <p>
              Every month you receive a clear report on spend, clicks, calls,
              form fills, cost per enquiry and what we changed. We explain what
              is working and what we plan next. We cannot promise fixed results,
              because markets and competition change, but we do promise honest
              numbers and steady optimisation.
            </p>

            <h3 className={h3Class}>Common PPC Mistakes We Avoid</h3>

            <ul className={ulClass}>
              {mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our clients have shared results from targeted advertising. Hawk
              Eye Shooting Institute said its grand opening succeeded thanks to
              targeted ads, and that it now receives steady student enquiries
              through Instagram and Google. Park Square said its campaigns
              attracted quality property leads and increased footfall at the
              site. The Buyzaar Mart shared that targeted campaigns brought
              quality franchise enquiries and stronger visibility across Delhi
              NCR. Ahlawat Pharmacy said people now find it through search and
              social ads, with orders and footfall growing steadily.
            </p>

            <h3 className={h3Class}>How to Choose a PPC Agency in Moradabad</h3>

            <ul className={ulClass}>
              {chooseChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Our PPC Team</h3>

            <p>
              Ready to turn searches into enquiries? Visit us at 12/11, Buddhi
              Vihar Phase 2, Moradabad, Uttar Pradesh 244001, call{" "}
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
              . Tell us your goal, and we will suggest a practical campaign
              plan.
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
              currentSlug="/ppc-google-ads-agency-in-moradabad"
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