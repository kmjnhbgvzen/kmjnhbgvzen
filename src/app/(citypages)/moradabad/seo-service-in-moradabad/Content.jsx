import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const layers = [
  { title: "1. SEO audit and strategy", text: "We start by studying your website, competitors, keywords and current visibility. The audit shows what is working, what is broken and what opportunities exist. From this, we create a clear plan with priorities." },
  { title: "2. Technical SEO", text: "Search engines must be able to read your website easily. We check page speed, mobile friendliness, site structure, broken links, indexing, secure connections and duplicate pages. Because we are also a web development company, we can fix many technical issues ourselves instead of only listing them." },
  { title: "3. On-page SEO", text: "We optimise page titles, descriptions, headings, text, images and internal links so each page clearly matches what customers search for. Every important service or product should have its own helpful page." },
  { title: "4. Content SEO", text: "Search engines reward pages that truly answer questions. We plan and write content that explains your services, solves customer problems and builds trust, from service pages to guides and blog posts." },
  { title: "5. Local SEO", text: "We set up and improve your Google Business Profile, keep your name, address and phone details consistent, guide you on collecting genuine reviews and build location-focused pages for areas you actually serve." },
  { title: "6. Authority and trust", text: "Search engines look for signs that other sites and people trust you. We help you build credible mentions, quality listings and a strong brand presence, using safe and honest methods only." },
];

const searchHabits = [
  "Many searches include the city name, such as service plus Moradabad, or the phrase near me.",
  "People type in English, Hindi or a mix of both, so content should reflect real wording.",
  "Most searches happen on mobile, so speed and clarity matter.",
  "Customers often check reviews and photos before calling.",
  "Questions are common, such as cost, how to choose and what is included, so helpful answers can bring you visibility.",
];

const roadmap = [
  { title: "Month 1: Audit and setup.", text: "Full audit, keyword research, tracking setup and fixing the most serious technical and local profile issues." },
  { title: "Month 2: Foundation pages.", text: "Improving key service pages, titles and internal links, and publishing the first content." },
  { title: "Month 3: Local strength.", text: "Strengthening Google Business Profile, listings and location pages, and starting a review collection routine." },
  { title: "Month 4: Content growth.", text: "Publishing more useful pages and guides aimed at the questions your customers ask." },
  { title: "Month 5: Authority building.", text: "Earning trusted mentions and refining pages that show promise based on data." },
  { title: "Month 6: Review and scale.", text: "Studying results, reporting clearly and planning the next phase with priorities that match your goals." },
];

const needs = [
  "Access to your website, Google Business Profile and analytics accounts",
  "Honest information about your services, strengths and target customers",
  "Real photos, product details and testimonials, with permission",
  "Quick approvals so work does not stall",
  "A willingness to collect genuine customer reviews",
];

const myths = [
  { myth: "SEO gives instant first-page results.", fact: "SEO takes time, and honest providers never promise fixed rankings." },
  { myth: "More keywords on a page is always better.", fact: "Clear, helpful writing works better than stuffing keywords." },
  { myth: "SEO is a one-time job.", fact: "Search changes and competitors improve, so steady care keeps results." },
  { myth: "Only big businesses need SEO.", fact: "Local and small businesses often gain the most." },
  { myth: "A beautiful website is enough.", fact: "Design must be supported by speed, structure and content." },
];

const industries = [
  { label: "Exporters and manufacturers:", text: "Catalogue pages, product descriptions and enquiry forms designed for buyers who search from far away." },
  { label: "Hospitals and clinics:", text: "Treatment and doctor pages, local profiles and trust-led content handled with care and accuracy." },
  { label: "Real estate and builders:", text: "Project pages, location pages and enquiry forms." },
  { label: "Retail and e-commerce:", text: "Product and category optimisation, clean site structure and faster pages." },
  { label: "Schools and colleges:", text: "Admission pages, course pages and updated notices." },
];

const chooseChecks = [
  "Ask for a clear plan and examples of past work.",
  "Avoid anyone who guarantees first-page rankings.",
  "Insist on owning your website, accounts and content.",
  "Look for plain-language reports.",
  "Prefer a team that can also improve your website and content.",
];

const faqs = [
  { q: "What are SEO services?", a: "SEO services improve your website and online profiles so your business appears higher in search results for relevant searches." },
  { q: "Why do I need SEO in Moradabad?", a: "Most customers search on Google first. SEO helps nearby and distant buyers find and contact you." },
  { q: "How long does SEO take?", a: "Early movement may appear within a few months. Lasting results usually need steady work over six months or more." },
  { q: "Do you guarantee first-page rankings?", a: "No. Rankings depend on many factors. We promise honest work, clear tracking and regular reports." },
  { q: "What does local SEO include?", a: "It includes Google Business Profile care, consistent listings, reviews and location-focused pages." },
  { q: "How much do SEO services cost?", a: "Cost depends on your website, competition and goals. Share your needs and we will give a written proposal." },
  { q: "Can you fix my website speed and errors?", a: "Yes. As a web development company, we can resolve many technical issues directly." },
  { q: "Will I get reports?", a: "Yes. You receive monthly plain-language reports on visibility, enquiries and next steps." },
  { q: "How do I start?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 to book an SEO discussion." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              SEO Services in Moradabad: Help Customers Find You on Google
            </h1>

            <p>
              When someone in Moradabad needs a doctor, a dealer, a supplier or
              a service, the first step is usually a Google search. If your
              business does not appear, that customer calls someone else. Search
              engine optimization, or SEO, is the practice of making your
              website and online presence easier for Google and for people to
              find, understand and trust. Zentrix Infotech provides SEO services
              in Moradabad that combine technical care, useful content and local
              visibility. From our office in Buddhi Vihar Phase 2, we have
              delivered 250+ projects for 270+ clients with a 4.7 out of 5
              rating.
            </p>

            <h3 className={h3Class}>Why SEO Matters for Moradabad Businesses</h3>

            <p>
              Paid ads stop bringing visitors the moment you stop paying. SEO
              builds visibility that keeps working. Over time, a well-optimized
              website attracts people who are already searching for what you
              offer, which often means better quality enquiries.
            </p>

            <p>
              For local businesses, SEO also decides who appears in the map
              results on Google, where many nearby customers make a quick
              choice. For exporters and dealers, SEO helps buyers who have never
              heard of you find your catalogue and contact you. In every case,
              the goal is the same: the right people finding you at the right
              moment.
            </p>

            <h3 className={h3Class}>Six Layers of Our SEO Services</h3>

            <p>
              Good SEO is not a single trick. It is a set of connected layers.
              We work on each one.
            </p>

            {layers.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>How Customers in Moradabad Search</h3>

            <p>Understanding search habits makes SEO more effective.</p>

            <ul className={ulClass}>
              {searchHabits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              We use this knowledge to choose keywords that match real intent,
              not just high search numbers.
            </p>

            <h3 className={h3Class}>A Six-Month SEO Roadmap</h3>

            {roadmap.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <p>
              SEO is a steady process. Many businesses see early movement in
              visibility within the first few months, but timing depends on
              competition, website condition and the work already done.
            </p>

            <h3 className={h3Class}>What We Need From You</h3>

            <p>SEO works best as a partnership. We ask for:</p>

            <ul className={ulClass}>
              {needs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>SEO Myths and Facts</h3>

            <ul className={ulClass}>
              {myths.map((item) => (
                <li key={item.myth}>
                  <strong>Myth:</strong> {item.myth} <strong>Fact:</strong>{" "}
                  {item.fact}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>SEO for Different Businesses</h3>

            <ul className={ulClass}>
              {industries.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Reports You Can Understand</h3>

            <p>
              Each month you receive a plain-language report covering
              visibility, visits, enquiries from search, work completed and
              plans for the next month. We focus on numbers that matter to your
              business, such as calls and form fills, not only traffic charts.
            </p>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our clients have shared practical results. Jigyasa Hospital
              reported a consistent rise in patient enquiries through Google and
              social media. Ahlawat Pharmacy said that people now discover it
              through search and social ads, with orders and footfall growing
              steadily. Jai Balaji Bath and Tiles shared that its local
              visibility improved and a steady flow of enquiries came through
              search and social media. Our portfolio also includes websites for
              The Buyzaar Mart, HerbsFox, PS Decor, Vasterior and KDEDU.
            </p>

            <h3 className={h3Class}>How to Choose an SEO Company in Moradabad</h3>

            <ul className={ulClass}>
              {chooseChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Our SEO Team</h3>

            <p>
              Ready to be found by more customers? Visit us at 12/11, Buddhi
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
              . Tell us about your business, and we will suggest your first SEO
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
              currentSlug="/seo-services-in-moradabad"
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