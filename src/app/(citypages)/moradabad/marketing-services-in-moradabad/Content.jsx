import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const jobs = [
  { label: "It gets you found.", text: "When someone searches for what you offer, your business should appear." },
  { label: "It builds trust.", text: "Reviews, clear information and a professional website help people feel safe choosing you." },
  { label: "It creates enquiries.", text: "Calls, forms, messages, bookings and orders are the real goal, not just likes or visits." },
  { label: "It teaches you what works.", text: "Tracking shows which channels bring customers, so your budget goes where it matters." },
];

const serviceBlocks = [
  {
    title: "Search Engine Optimization (SEO) and Local SEO",
    text: "SEO helps your website appear when people search on Google. Local SEO focuses on searches tied to a place, such as services near me or a service in Moradabad. We look at your keywords, website structure, page content, speed and Google Business Profile so that customers nearby can find you. SEO builds over time, so we focus on steady, lasting improvement and make no promises about ranking positions.",
  },
  {
    title: "Social Media Marketing",
    text: "We help you plan and run a presence on platforms such as Facebook, Instagram and LinkedIn. This covers content ideas, posts, creative designs, community replies and paid promotion, with a tone that suits your brand and audience.",
  },
  {
    title: "Paid Advertising",
    text: "Search ads and social media ads can reach people at the moment they are ready to act. We help with campaign setup, audience targeting, ad copy, landing pages, budget control and ongoing optimisation. Our clients have used targeted ads for launches, store openings and enquiry generation.",
  },
  {
    title: "Content Marketing",
    text: "Useful content earns attention and trust. We create website pages, blogs, guides and FAQs that answer real customer questions, which also supports your SEO. Our own blog covers topics such as export website development, voice search SEO and AI in e-commerce, showing the kind of long-form content we write.",
  },
  {
    title: "Website and Landing Page Support",
    text: "Marketing works best when visitors land on a page that is clear, fast and easy to act on. We design and build websites and campaign landing pages with strong layouts, simple forms and visible call and WhatsApp buttons.",
  },
  {
    title: "Creative Design",
    text: "Posts, ad creatives, banners and brand visuals help your marketing look consistent and professional across every channel.",
  },
  {
    title: "Reporting and Tracking",
    text: "We set up tracking so that calls, forms and enquiries can be measured. You receive clear reports that explain what happened, what it means and what we recommend next.",
  },
];

const goals = [
  { goal: "Be found when people search locally", services: "Local SEO, Google Business Profile, reviews" },
  { goal: "Launch a new shop, clinic or brand", services: "Social media, paid ads, landing page" },
  { goal: "Get more enquiries quickly", services: "Search ads, social ads, landing pages" },
  { goal: "Build long-term trust", services: "Content, SEO, reviews, consistent social presence" },
  { goal: "Reach dealers, builders or B2B buyers", services: "LinkedIn, search ads, a strong website" },
  { goal: "Sell products online", services: "E-commerce website, product SEO, social and search ads" },
  { goal: "Improve your current results", services: "Tracking review, campaign clean-up, new landing pages" },
];

const industries = [
  { label: "Exporters and manufacturers:", text: "a catalogue-style website, SEO for buyer searches, LinkedIn outreach and enquiry forms that make it easy for overseas buyers to request quotes." },
  { label: "Healthcare:", text: "Google Business Profile, appointment-focused pages, patient-friendly content and careful, ethical messaging. One of our hospital clients reported a steady rise in patient enquiries through Google and social media after our marketing efforts." },
  { label: "Retail and local shops:", text: "local SEO, social ads and offers that bring both orders and footfall. A pharmacy client told us that people now discover them through search and social ads, with orders and footfall growing steadily." },
  { label: "Real estate and construction:", text: "campaigns that attract buyers and dealers, supported by project pages and lead forms. A builder and a tiles dealer client both reported better local visibility and quality enquiries." },
  { label: "Education and training:", text: "inquiry campaigns for admissions and course launches. A shooting institute client said targeted ads helped their grand opening and continue to bring student enquiries from Instagram and Google." },
  { label: "Hospitality and travel:", text: "seasonal campaigns, social content and booking-focused pages. A resort client noted a boost in bookings during peak seasons." },
  { label: "Franchise and expanding brands:", text: "targeted campaigns that bring franchise enquiries and local brand awareness." },
];

const process = [
  { label: "Understand your business.", text: "We learn about your products, customers, competitors and goals." },
  { label: "Audit what exists.", text: "We check your website, search presence, social pages and any running ads." },
  { label: "Build the plan.", text: "We choose the channels, messages and budget priorities that fit your goal, and agree what success looks like." },
  { label: "Prepare the foundation.", text: "We fix or build the website pages, tracking and profiles your campaigns will depend on." },
  { label: "Launch and run.", text: "We publish content, start campaigns and respond to early signals." },
  { label: "Measure and report.", text: "You see clear numbers for calls, forms, messages and enquiries." },
  { label: "Improve every month.", text: "We adjust budgets, creatives, keywords and pages based on real data." },
];

const whyUs = [
  { label: "Experience across industries:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Marketing and technology under one roof:", text: "websites, apps, software and campaigns are handled by teams that work together." },
  { label: "Local understanding:", text: "we know how Moradabad customers search, compare and decide." },
  { label: "Clear communication:", text: "plain-language reports and regular check-ins, so you always know where your money is going." },
  { label: "Business-minded approach:", text: "we focus on enquiries and customers, not vanity numbers." },
  { label: "Honest expectations:", text: "we do not promise rankings or guaranteed leads. We promise careful work, clear tracking and steady improvement." },
];

const costFactors = [
  "The services you choose and how many channels you run",
  "Your competition and the size of your target audience",
  "Advertising spend, which is paid to the platforms and is separate from service fees",
  "The amount of content and creative design needed",
  "The state of your current website and tracking",
  "Whether you are launching new or improving existing marketing",
];

const mistakes = [
  "Spending on ads before the website is ready to convert visitors",
  "Choosing every channel instead of the few that fit your customers",
  "Measuring likes instead of calls, enquiries and orders",
  "Ignoring reviews and customer replies",
  "Stopping SEO or content after only a few weeks",
  "Hiring on promises of guaranteed rankings or instant leads",
  "Not tracking where enquiries come from",
];

const faqs = [
  { q: "What marketing services do you offer in Moradabad?", a: "We offer SEO, local SEO, social media marketing, paid ads, content marketing, landing pages, creative design and reporting." },
  { q: "Which marketing service is best for a small business?", a: "Local SEO, a Google Business Profile and focused social or search ads usually give small businesses a strong start." },
  { q: "How soon will I see results?", a: "Ads can bring enquiries sooner. SEO and content build over months. We set realistic expectations after reviewing your market." },
  { q: "Do you guarantee rankings or leads?", a: "No. Nobody can honestly guarantee rankings. We promise careful work, clear tracking and steady improvement." },
  { q: "How much do marketing services cost?", a: "Cost depends on services, competition, content needs and ad spend. Share your goals for a clear written proposal." },
  { q: "Is advertising budget included in your fee?", a: "No. Ad spend is paid to the platforms and is separate from service fees. We help you plan and control it." },
  { q: "Do you only work with Moradabad businesses?", a: "No. We are based in Moradabad and also work with clients elsewhere, including Delhi NCR." },
  { q: "Can you build my website and market it?", a: "Yes. We build websites and landing pages, then support them with marketing so everything works together." },
  { q: "How will I know what is working?", a: "You receive regular reports showing calls, forms, enquiries and what we plan to improve next." },
];

const LabelList = ({ items }) => (
  <ul className={ulClass}>
    {items.map((item) => (
      <li key={item.label}>
        <strong>{item.label}</strong> {item.text}
      </li>
    ))}
  </ul>
);

const PlainList = ({ items }) => (
  <ul className={ulClass}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Marketing Services in Moradabad
            </h2>

            <p>
              Having a good product or service is only half the job. The other
              half is making sure the right people find you, trust you and
              choose you. In Moradabad, where exporters, hospitals, schools,
              retailers, builders and service providers all compete for
              attention, a clear marketing plan can be the difference between a
              quiet phone and a steady flow of enquiries.
            </p>

            <p>
              Zentrix Infotech offers marketing services in Moradabad that
              connect strategy, creative work, technology and data. We help
              local businesses get found on Google, build an active presence on
              social media, run targeted ads and turn visitors into customers.
              Our office is at 12/11, Buddhi Vihar Phase 2, Moradabad, so
              planning sessions and reviews can happen in person.
            </p>

            <h3 className={h3Class}>What Marketing Should Do for Your Business</h3>

            <p>
              Marketing is not just posting online or running ads. Good
              marketing does four jobs.
            </p>

            <LabelList items={jobs} />

            <p>
              If your current marketing does not do these four things, it is
              time for a plan.
            </p>

            <h3 className={h3Class}>Our Marketing Services</h3>

            <p>
              Zentrix Infotech provides digital marketing as part of a wider
              service set that also includes web development, UI/UX design,
              mobile apps, software and cloud solutions. That means your
              marketing can rest on a website and systems that actually work.
            </p>

            {serviceBlocks.map((block) => (
              <div key={block.title} className="space-y-3">
                <h4 className={h4Class}>{block.title}</h4>
                <p>{block.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>Which Marketing Service Fits Your Goal?</h3>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm sm:text-base">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th scope="col" className="border-b border-gray-200 px-4 py-3 font-semibold">
                      Your goal
                    </th>
                    <th scope="col" className="border-b border-gray-200 px-4 py-3 font-semibold">
                      Services that usually help
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {goals.map((row) => (
                    <tr key={row.goal} className="border-b border-gray-100">
                      <td className="px-4 py-3 align-top">{row.goal}</td>
                      <td className="px-4 py-3 align-top">{row.services}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Most businesses combine two or three of these rather than trying
              everything at once.
            </p>

            <h3 className={h3Class}>Marketing Ideas for Moradabad Industries</h3>

            <LabelList items={industries} />

            <h3 className={h3Class}>Our Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>Why Zentrix Infotech for Marketing in Moradabad</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>What Affects Marketing Cost</h3>

            <p>
              We prefer to recommend a plan after understanding your goals. The
              main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              A smaller, focused plan that you can sustain usually beats a large
              plan you cannot maintain.
            </p>

            <h3 className={h3Class}>Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Marketing Plan in Moradabad</h3>

            <p>
              Tell us about your business, your customers and what you want more
              of, whether that is calls, bookings, orders or footfall. We will
              suggest a practical starting plan.
            </p>

            <p>
              <span role="img" aria-label="phone">
                📞
              </span>{" "}
              <strong>Call:</strong>{" "}
              <a href="tel:+917248800839" className={linkClass}>
                +91 72488 00839
              </a>
              <br />
              <span role="img" aria-label="WhatsApp">
                💬
              </span>{" "}
              <strong>WhatsApp:</strong>{" "}
              <a
                href="https://wa.me/916397036898"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                +91 63970 36898
              </a>
              <br />
              <span role="img" aria-label="email">
                ✉️
              </span>{" "}
              <strong>Email:</strong>{" "}
              <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                info@zentrixinfotech.com
              </a>
              <br />
              <span role="img" aria-label="location">
                📍
              </span>{" "}
              12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001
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

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  10. How do I get started?
                </h4>
                <p>
                  Call{" "}
                  <a href="tel:+917248800839" className={linkClass}>
                    +91 72488 00839
                  </a>{" "}
                  or message us on WhatsApp at{" "}
                  <a
                    href="https://wa.me/916397036898"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    +91 63970 36898
                  </a>{" "}
                  to discuss your goals.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/marketing-services-in-moradabad"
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