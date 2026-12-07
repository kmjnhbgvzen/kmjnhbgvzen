import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const whatItIncludes = [
  "A properly set up WhatsApp Business profile and product catalogue",
  "Click-to-chat links and buttons on your website, ads and social pages",
  "Quick replies and greeting messages for faster responses",
  "Labels and organized chats to track leads",
  "Opt-in broadcast lists for updates and offers",
  "Follow-up messages after enquiries, orders and appointments",
  "Campaigns that lead people to a WhatsApp conversation",
];

const whyItWorks = [
  { label: "Customers already use it.", text: "There is no new app to learn. People open WhatsApp many times a day." },
  { label: "It feels personal.", text: "A conversation builds trust faster than a form or an email." },
  { label: "It is quick.", text: "Customers can ask a question and get an answer in minutes." },
  { label: "It suits visual selling.", text: "Photos of products, projects, menus and samples are easy to share." },
  { label: "It works across languages.", text: "Customers can write in Hindi, English or a mix, and you can reply the same way." },
  { label: "It supports follow-up.", text: "A polite message after an enquiry often turns a “maybe” into a sale." },
];

const fits = [
  { label: "Exporters and manufacturers.", text: "Share catalogues, answer product questions and keep buyers updated on samples and orders." },
  { label: "Clinics and hospitals.", text: "Send appointment confirmations, reminders and general health information. Always keep patient details private and avoid sharing sensitive medical information in broadcasts." },
  { label: "Retailers and food businesses.", text: "Share new arrivals, menus, order updates and delivery confirmations." },
  { label: "Real estate, interiors and events.", text: "Send project photos, brochures and site visit details, and follow up with interested buyers or clients." },
  { label: "Schools and coaching.", text: "Share admission information, schedules and announcements with parents who have agreed to receive them." },
  { label: "Service businesses.", text: "Handle quotes, bookings and customer support in one place." },
];

const journey = [
  "A customer discovers you through search, social media, ads or a referral.",
  "They tap a WhatsApp button on your website, profile or ad.",
  "You reply quickly with helpful information.",
  "You follow up politely if they do not decide immediately.",
  "You support them after the sale, which leads to repeat business and referrals.",
];

const services = [
  { label: "Profile and catalogue setup.", text: "Complete business information, categories, timings, description and a product or service catalogue, so you look professional from the first message." },
  { label: "Click-to-chat integration.", text: "WhatsApp buttons and links placed on your website, landing pages, social profiles and Google Business Profile, so interested visitors can reach you in one tap." },
  { label: "Message templates.", text: "Greeting messages, away messages and quick replies written in a clear, friendly tone, in the languages your customers use." },
  { label: "Lead handling process.", text: "A simple method to label, track and follow up enquiries so none are lost." },
  { label: "Opt-in list building.", text: "Ethical ways to collect permission from customers, such as a checkbox on a form or an invitation after a purchase." },
  { label: "Campaign planning.", text: "Occasional, relevant updates such as new arrivals, seasonal offers, event reminders or useful tips." },
  { label: "Campaigns that lead to WhatsApp.", text: "Advertising and social posts designed to start a conversation, planned within your overall digital marketing strategy." },
  { label: "Reporting and improvement.", text: "Reviewing which channels bring chats, which messages get replies and where leads drop off." },
];

const rules = [
  { label: "Get permission.", text: "Message people who have agreed to hear from you. Do not add people to groups or lists without asking." },
  { label: "Do not spam.", text: "Avoid sending bulk, unsolicited messages to numbers you collected from other sources." },
  { label: "Make it easy to opt out.", text: "If someone asks you to stop, stop immediately." },
  { label: "Be relevant.", text: "Send messages that help, not messages that only push." },
  { label: "Use the right tools.", text: "The standard WhatsApp Business app suits small teams. Larger volumes and automated messaging need approved business messaging tools with pre-approved message templates, and usage rules and charges are set by the platform." },
  { label: "Respect privacy.", text: "Never share customer information, and handle health, financial or personal details with care." },
];

const practices = [
  { label: "Reply fast.", text: "Speed is often the difference between winning and losing an enquiry. Set clear working hours and a greeting message for times when you are unavailable." },
  { label: "Keep messages short and clear.", text: "One idea per message works better than a long block of text." },
  { label: "Use photos and short videos.", text: "Visuals help customers decide." },
  { label: "Personalize.", text: "Use the customer’s name and mention what they asked about." },
  { label: "Do not over-message.", text: "A few useful messages are better than daily promotions." },
  { label: "Segment your list.", text: "Send product updates only to people interested in those products." },
  { label: "Always include a clear next step,", text: "such as “reply YES to book” or “tap to see the catalogue.”" },
  { label: "Measure.", text: "Track how many chats start, how many convert and which source brings the best enquiries." },
];

const mistakes = [
  "Using a personal number for business with no labels or structure",
  "Sending the same promotion to everyone",
  "Ignoring messages for hours",
  "Adding people to groups without permission",
  "Sharing too many forwards or low-quality messages",
  "Not tracking where chats come from",
  "Forgetting to connect WhatsApp with the website and other channels",
];

const connectItems = [
  "A visible WhatsApp button on every key page of your website",
  "A pre-filled message so visitors start a chat with context",
  "WhatsApp links on your Google Business Profile and social pages",
  "Ad and social campaigns that invite people to message you",
  "A simple lead tracking sheet or system",
];

const needs = [
  "Your business details, services or product list",
  "Photos and a catalogue, or a plan to prepare them",
  "The languages your customers use",
  "A person who will reply to chats during business hours",
  "A list of existing customers who have agreed to receive updates, where available",
];

const faqs = [
  { q: "What is WhatsApp marketing?", a: "It is using WhatsApp to attract enquiries, answer questions, follow up on leads and support customers, with their permission." },
  { q: "Is bulk messaging allowed?", a: "Only to people who agreed to receive messages. Unsolicited bulk messaging can get your number restricted or banned." },
  { q: "Do I need the WhatsApp Business app?", a: "Yes, for most small businesses. It offers a business profile, catalogue, labels, greeting messages and quick replies." },
  { q: "Can WhatsApp bring me new customers?", a: "It helps convert interested people. Pair it with your website, search, social media and ads to bring them in." },
  { q: "How do I build a WhatsApp contact list?", a: "Ask for permission through forms, checkboxes or after a purchase, and explain what messages they will receive." },
  { q: "Is WhatsApp suitable for clinics?", a: "Yes, for reminders and general information. Keep patient details private and avoid sensitive medical content in broadcasts." },
  { q: "Can you add a WhatsApp button to my website?", a: "Yes. We add click-to-chat buttons with pre-filled messages across key pages of your site." },
  { q: "Do you guarantee results?", a: "No. Results depend on your offer, response speed and consistency. We focus on a sound, compliant setup." },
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
              WhatsApp Marketing Services in Moradabad: Turn Everyday Chats Into
              Customers
            </h1>

            <p>
              In Moradabad, a large share of business already happens on
              WhatsApp. Customers ask for prices, share photos of what they
              need, confirm orders and book appointments in a chat, not on a
              form. If your business treats WhatsApp as an afterthought, you are
              leaving enquiries on the table. If you use it well, it becomes one
              of the fastest and most personal ways to win and keep customers.
            </p>

            <p>
              This guide explains WhatsApp marketing in plain terms: what it is,
              what works, how to do it without annoying people or risking your
              account and how Zentrix Infotech can help you build it into your
              wider digital marketing.
            </p>

            <h3 className={h3Class}>What Is WhatsApp Marketing?</h3>

            <p>
              WhatsApp marketing means using WhatsApp to attract enquiries,
              answer questions, share useful updates, follow up on leads and
              support customers. It is not about sending mass messages to
              strangers. The strongest WhatsApp marketing is permission-based:
              people choose to hear from you, and you give them something
              useful.
            </p>

            <p>It can include:</p>

            <PlainList items={whatItIncludes} />

            <h3 className={h3Class}>
              Why WhatsApp Works So Well for Local Businesses
            </h3>

            <LabelList items={whyItWorks} />

            <h3 className={h3Class}>Where WhatsApp Marketing Fits in Moradabad</h3>

            <LabelList items={fits} />

            <h3 className={h3Class}>Our WhatsApp Marketing Approach</h3>

            <p>
              We treat WhatsApp as part of a larger customer journey, not a
              stand-alone trick. The journey usually looks like this:
            </p>

            <PlainList items={journey} ordered />

            <p>Each step needs the right setup, which is where we help.</p>

            <h3 className={h3Class}>
              WhatsApp Marketing Services We Can Plan With You
            </h3>

            <p>
              Because WhatsApp marketing works best when it connects with your
              website and campaigns, we plan it as part of your digital
              marketing. Typical components include:
            </p>

            <LabelList items={services} />

            <h3 className={h3Class}>The Rules That Protect Your Business</h3>

            <p>
              WhatsApp has policies, and ignoring them can get your number
              restricted or banned. Good marketing respects them.
            </p>

            <LabelList items={rules} />

            <p>
              Be cautious of anyone who promises to message thousands of random
              numbers for you. It may feel like quick reach, but it risks your
              account and your reputation.
            </p>

            <h3 className={h3Class}>Best Practices That Actually Work</h3>

            <LabelList items={practices} />

            <h3 className={h3Class}>Common Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>
              Connecting WhatsApp With Your Website and Marketing
            </h3>

            <p>
              WhatsApp works best when people can find you easily. We recommend:
            </p>

            <PlainList items={connectItems} />

            <p>
              At Zentrix Infotech, we build websites with WhatsApp and
              click-to-call buttons as standard contact paths, so your marketing
              and your site work together.
            </p>

            <h3 className={h3Class}>Proof of Our Digital Marketing Work</h3>

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects completed for over 270 clients. Clients describe results
              from digital campaigns in their own words. Hawk Eye Shooting
              Institute said targeted ads helped make its grand opening a
              success and now bring consistent student enquiries through
              Instagram and Google. Jai Balaji Bath and Tiles said local
              visibility improved and enquiries arrive steadily through social
              media and search. Ahlawat Pharmacy said people now discover them
              through search and social ads.
            </p>

            <p>
              These stories show how visibility on search and social platforms
              creates the enquiries that WhatsApp then helps you convert. We do
              not promise instant or guaranteed results, because outcomes depend
              on your business, offer and consistency.
            </p>

            <h3 className={h3Class}>What We Need From You</h3>

            <PlainList items={needs} />

            <h3 className={h3Class}>Start With a Simple Plan</h3>

            <p>
              If you are new to WhatsApp marketing, start small. Set up a clean
              business profile, add click-to-chat buttons, prepare greeting and
              quick-reply messages and track every enquiry. Once that works, add
              opt-in updates and campaigns.
            </p>

            <h3 className={h3Class}>Talk to Zentrix Infotech</h3>

            <p>
              Tell us about your business, and we will suggest a practical,
              permission-based plan for using WhatsApp alongside your website
              and digital marketing.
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
              currentSlug="/moradabad/whatsapp-marketing-services-moradabad"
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