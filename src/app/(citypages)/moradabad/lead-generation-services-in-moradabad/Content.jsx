import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const leadTypes = [
  "A phone call asking about your service",
  "A WhatsApp message asking for a price",
  "A form submission requesting a quote or appointment",
  "An email enquiry from an overseas buyer",
  "A visit to your showroom after seeing your ad",
];

const qualityFactors = [
  { label: "Relevance:", text: "people who need what you offer" },
  { label: "Location:", text: "people who are in your service area, or the markets you want" },
  { label: "Intent:", text: "people who are actively looking, not just curious" },
  { label: "Budget fit:", text: "people who can realistically afford your offer" },
  { label: "Contactability:", text: "people who give correct details and are willing to talk" },
];

const systemParts = [
  { label: "Attract.", text: "Bring the right people to you through search, social media, ads, referrals and your website." },
  { label: "Capture.", text: "Give them an easy way to get in touch, such as a clear form, a call button or a WhatsApp link." },
  { label: "Qualify.", text: "Ask a few simple questions so you know who is serious." },
  { label: "Follow up.", text: "Respond quickly and keep in touch until they decide." },
  { label: "Measure.", text: "Track where leads come from and which ones become customers, so you spend more on what works." },
];

const channels = [
  { label: "Your website.", text: "The base of everything. If it is slow, confusing or hard to use on a phone, you lose leads from every other channel." },
  { label: "Search engines.", text: "People searching for what you offer are some of your best prospects. Local search, service pages and helpful content bring in leads with real intent." },
  { label: "Google Business Profile.", text: "A complete profile with reviews, photos and accurate details brings calls and direction requests from nearby customers." },
  { label: "Social media.", text: "Facebook, Instagram and LinkedIn help you build awareness and engage people, and paid campaigns can target by location and interest." },
  { label: "Paid ads.", text: "Search and social ads can bring faster results while organic channels grow, if the targeting, message and landing page are right." },
  { label: "WhatsApp.", text: "Many enquiries now arrive here. A quick, friendly response often decides who wins the customer." },
  { label: "Referrals and reviews.", text: "Satisfied customers are an excellent source of new leads. A simple system for asking, thanking and rewarding referrals pays off." },
  { label: "Email and content.", text: "Helpful articles, guides and newsletters keep you in front of people who are not ready to buy yet." },
];

const landingPoints = [
  "Has one clear goal, such as “request a quote” or “book an appointment”",
  "States the main benefit in the first few seconds",
  "Shows proof, such as client feedback and real work",
  "Keeps forms short, asking only what you need",
  "Offers several ways to contact you",
  "Loads fast and works well on mobile",
  "Avoids distractions that lead people away",
];

const byType = [
  { label: "Exporters and manufacturers.", text: "Detailed product pages, request-for-quote forms and trust pages attract serious buyers. Search visibility for product terms and a polished company profile support enquiries from abroad." },
  { label: "Clinics and hospitals.", text: "Appointment forms, clear doctor and treatment pages and a strong Google profile bring patients. Keep health information general, accurate and compliant with professional advertising rules." },
  { label: "Schools, colleges and coaching.", text: "Admission enquiry forms, campus information and timely follow-up convert interest into applications. Hawk Eye Shooting Institute said targeted ads helped make its grand opening a success and now bring consistent student enquiries through Instagram and Google." },
  { label: "Real estate, interiors and events.", text: "Portfolio pages, project videos and quick call-backs help. Clients like Vasterior and PS Decor describe websites that present their work well and make it easy for clients to get in touch." },
  { label: "Retail and local shops.", text: "Local search, Google reviews, offers and WhatsApp catalogues bring footfall and orders. Jai Balaji Bath and Tiles said local visibility improved and enquiries now arrive steadily through social media and search." },
  { label: "Healthcare retail and pharmacies.", text: "Ahlawat Pharmacy said people now discover them through search and social ads." },
  { label: "B2B and service companies.", text: "Case studies, clear service pages and LinkedIn activity attract business customers. Intirio World said the digital marketing push helped it generate qualified leads consistently." },
];

const followUp = [
  { label: "Reply quickly.", text: "Aim to respond within minutes during business hours, and set a clear greeting message for off-hours." },
  { label: "Be helpful, not pushy.", text: "Answer the question first, then suggest the next step." },
  { label: "Follow up politely.", text: "If a lead goes quiet, send a friendly reminder after a day or two." },
  { label: "Keep records.", text: "Note who enquired, what they wanted and what you said." },
  { label: "Use WhatsApp wisely.", text: "Message people who contacted you or agreed to hear from you. Do not add people to lists without permission." },
  { label: "Know when to stop.", text: "If someone says no, thank them and close the loop." },
];

const sheetFields = [
  "Date and source, such as website, Google, Instagram, referral or WhatsApp",
  "Name and contact details",
  "What they asked for",
  "Stage, such as new, contacted, quote sent, won or lost",
  "Next follow-up date",
  "Reason, if lost",
];

const measureItems = [
  "Number of enquiries per channel",
  "Share of enquiries that are relevant",
  "How quickly you respond",
  "How many become quotes and then customers",
  "Cost per enquiry and cost per customer, calculated from your own spending and results",
];

const approach = [
  { label: "Understand your business.", text: "Who is your ideal customer, what do you sell and where are you strongest?" },
  { label: "Fix the foundation.", text: "A fast, mobile-friendly website with clear contact paths, landing pages and accurate business profiles." },
  { label: "Build visibility.", text: "Search optimization, local presence, social media and content that bring the right people." },
  { label: "Plan campaigns.", text: "Targeted ads with clear messages and focused landing pages, within a budget you approve." },
  { label: "Set up capture and follow-up.", text: "Forms, call buttons and WhatsApp links, with a simple process for responding and tracking." },
  { label: "Measure and refine.", text: "Regular reviews to see what works, then improve it." },
];

const needs = [
  "A clear description of your services and ideal customers",
  "Your goals, such as more calls, quote requests or appointments",
  "The area or markets you want to serve",
  "A person who will respond to enquiries promptly",
  "Access to your website and business profiles where relevant",
];

const faqs = [
  { q: "What is lead generation?", a: "It is attracting people who may buy from you and capturing their enquiries so you can follow up." },
  { q: "Which channels bring the best leads?", a: "It depends on your business. Website, local search, Google profile, social media, ads, WhatsApp and referrals all work." },
  { q: "Do you sell lead lists?", a: "No. Bought lists are often outdated and unwilling to hear from you. We focus on genuine, interested enquiries." },
  { q: "Can you guarantee a number of leads?", a: "No. Results depend on your offer, market and response speed. We focus on a sound system and steady improvement." },
  { q: "Why do I get leads that never buy?", a: "Common causes are weak targeting, unclear pricing, slow replies or a poor landing page. Tracking helps find the cause." },
  { q: "How fast should I respond to a lead?", a: "As quickly as possible, ideally within minutes during business hours. Speed often decides who wins the customer." },
  { q: "Do I need a landing page?", a: "For ads, yes. A focused page with one goal and a short form usually performs better than a general homepage." },
  { q: "How long does lead generation take to work?", a: "Ads can bring enquiries quickly. Search and content take longer but last. A balanced plan uses both." },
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

const PlainList = ({ items, ordered = false }) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={ordered ? olClass : ulClass}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Tag>
  );
};

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Lead Generation Services in Moradabad: Attract the Right Customers
              and Turn Them Into Enquiries
            </h1>

            <p>
              Every business wants more customers, but customers start as leads:
              people who show interest by calling, messaging, filling in a form
              or asking for a quote. Without a steady flow of the right leads,
              even a good business struggles to grow.
            </p>

            <p>
              The hard part is not getting leads. It is getting leads who are
              genuinely interested, can afford you and are ready to talk. This
              guide explains lead generation in simple terms, shows how a proper
              lead system works for Moradabad businesses and describes how
              Zentrix Infotech combines websites, search, social media and
              follow-up to help you bring in better enquiries.
            </p>

            <h3 className={h3Class}>What Is Lead Generation?</h3>

            <p>
              Lead generation is the process of attracting people who might buy
              from you and collecting their contact details or enquiries, so you
              can follow up. A lead can be:
            </p>

            <PlainList items={leadTypes} />

            <p>
              Not every lead becomes a customer, which is why quality matters as
              much as quantity.
            </p>

            <h3 className={h3Class}>
              Lead Quality Matters More Than Lead Quantity
            </h3>

            <p>
              Fifty random enquiries from people who cannot buy are less useful
              than five from people who are ready. A good lead system focuses
              on:
            </p>

            <LabelList items={qualityFactors} />

            <p>
              Be cautious of anyone who sells you large lists of phone numbers
              or promises hundreds of leads for a small fee. Bought lists are
              usually outdated, unrelated and unwilling to hear from you, and
              contacting them can damage your reputation and break platform and
              privacy rules.
            </p>

            <h3 className={h3Class}>The Five Parts of a Working Lead System</h3>

            <p>
              Think of lead generation as a chain. If one link is weak, the
              whole thing suffers.
            </p>

            <LabelList items={systemParts} ordered />

            <p>
              Many businesses invest heavily in step one and ignore steps two to
              five. That is why money is spent but results are disappointing.
            </p>

            <h3 className={h3Class}>
              Where Leads Come From: Channels That Work Locally
            </h3>

            <LabelList items={channels} />

            <h3 className={h3Class}>Landing Pages: Where Leads Are Won or Lost</h3>

            <p>
              When someone clicks an ad or a link, where they land matters
              enormously. A good landing page:
            </p>

            <PlainList items={landingPoints} />

            <p>
              Sending ad traffic to a general homepage usually wastes money. A
              focused page for each offer performs better.
            </p>

            <h3 className={h3Class}>Lead Generation by Business Type</h3>

            <LabelList items={byType} />

            <h3 className={h3Class}>Follow-Up: The Most Overlooked Step</h3>

            <p>
              Many leads are lost not because they were poor, but because nobody
              responded in time.
            </p>

            <LabelList items={followUp} />

            <h3 className={h3Class}>A Simple Lead Tracking Sheet</h3>

            <p>
              Even a basic sheet changes how you work. Record, for each lead:
            </p>

            <PlainList items={sheetFields} />

            <p>
              Review it weekly. You will quickly see which channels bring the
              best leads and where leads are being dropped.
            </p>

            <h3 className={h3Class}>What to Measure</h3>

            <p>Focus on numbers that connect to business results:</p>

            <PlainList items={measureItems} />

            <p>
              These figures belong to your business and change with your market,
              so we avoid quoting generic benchmarks. Your own data is the best
              guide.
            </p>

            <h3 className={h3Class}>Our Approach at Zentrix Infotech</h3>

            <p>
              We build lead generation on the foundation of a strong website and
              well-planned digital marketing.
            </p>

            <LabelList items={approach} ordered />

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects completed for over 270 clients. We do not promise
              specific lead numbers or guaranteed results, because outcomes
              depend on your offer, market, pricing and how quickly you respond.
            </p>

            <h3 className={h3Class}>What We Need From You</h3>

            <PlainList items={needs} />

            <h3 className={h3Class}>Be Honest About Timelines</h3>

            <p>
              Paid ads can bring enquiries quickly, but they stop when the
              budget stops. Search and content take longer, but build lasting
              value. A balanced plan uses both, and you should expect gradual
              improvement as you refine your approach, not overnight results.
            </p>

            <h3 className={h3Class}>Talk to Zentrix Infotech</h3>

            <p>
              Tell us about your business and goals, and we will suggest a
              practical lead generation plan that fits your budget and market.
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
              currentSlug="/moradabad/lead-generation-services-moradabad"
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