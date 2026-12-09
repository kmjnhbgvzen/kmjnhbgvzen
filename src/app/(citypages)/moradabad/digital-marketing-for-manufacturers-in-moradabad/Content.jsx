import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const buyerJourney = [
  { label: "Search.", text: "They look for a product type, such as brass decor items, metal handicrafts, hardware or custom manufacturing, along with words like manufacturer, supplier or exporter." },
  { label: "Shortlist.", text: "They open several websites and look for product range, quality proof, capacity and how professional the business appears." },
  { label: "Verify.", text: "They look for factory photos, process details, certifications that are genuinely held, sample policy, packaging and past work." },
  { label: "Enquire.", text: "They send a request for quotation, a message or an email, and judge how fast and clearly you reply." },
  { label: "Test.", text: "They may request samples, discuss terms and compare you with other suppliers." },
];

const serviceBlocks = [
  { title: "Manufacturer Website and Product Catalogue", text: "Your website is your digital showroom and your first sales conversation. We design clear, fast, mobile-friendly websites with product categories, detailed product pages, photo galleries, specifications, customisation options, factory and process information, company profile, certifications you genuinely hold and clear contact options." },
  { title: "Request for Quotation (RFQ) and Enquiry Forms", text: "A good manufacturer website makes it easy to ask for a price. We create RFQ forms that collect the details you need, such as product, quantity, finish, destination and timeline, so your team can reply quickly and accurately." },
  { title: "Search Engine Optimization (SEO)", text: "We help buyers find your products when they search for manufacturers and suppliers. This covers product keywords, category pages, product descriptions, image optimisation, technical health of the website and local and international search signals. SEO builds over time, and we make no ranking promises." },
  { title: "Google Business Profile and Local Search", text: "A complete profile for your factory or office helps local and visiting buyers find you, get directions and contact you, and supports your credibility." },
  { title: "LinkedIn and B2B Social Media", text: "LinkedIn can help you reach buyers, distributors and sourcing professionals with product updates, factory stories, process videos and company news. Instagram and Facebook can also showcase finished products and craftsmanship to a wider audience." },
  { title: "Search and Social Ads for B2B", text: "Targeted ads can reach buyers searching for specific products or business audiences with relevant interests. We structure campaigns by product line and region, and send clicks to focused pages with a clear enquiry option." },
  { title: "Content Marketing", text: "Product guides, buying tips, material and finish explainers, care instructions and process stories build authority and help your website appear for more searches. Technical claims should be checked by your team before publication." },
  { title: "Photography and Video Guidance", text: "Buyers rely on images. We guide you on clear product photography, factory walkthroughs and process videos. If a project needs professional shooting or editing, we confirm the scope and who handles it at the start." },
  { title: "Enquiry Tracking and Reporting", text: "We track calls, forms, WhatsApp messages and website actions, and show which sources bring serious business enquiries." },
];

const websiteMustShow = [
  "A clear list of product categories with strong photos",
  "Specifications such as materials, sizes, finishes and customisation options",
  "Minimum order and sample information, where you are able to share it",
  "Packaging, shipping and delivery information",
  "Photos and videos of your workshop, tools, craftsmen and quality checks",
  "Certifications, awards or memberships that you genuinely hold, with proof available on request",
  "Contact details, including a phone number, WhatsApp and email that are monitored",
  "A short, simple RFQ form",
  "Fast loading and mobile-friendly design",
];

const manufacturerTypes = [
  { label: "Brass, metal and handicraft manufacturers:", text: "showcase craftsmanship, finishes, product ranges and custom orders, with strong visuals and clear enquiry options for retailers and importers." },
  { label: "Hardware and engineering product manufacturers:", text: "focus on specifications, materials, capacity, quality processes and technical documents that procurement teams expect." },
  { label: "Home decor and furnishing manufacturers:", text: "use lifestyle imagery, catalogue pages and seasonal collection campaigns to reach retailers and designers." },
  { label: "Packaging and industrial supply manufacturers:", text: "show product types, customisation, supply capacity and reliability, supported by case examples where you have permission." },
  { label: "Food and consumer product manufacturers:", text: "emphasise quality, safety information, packaging and distribution options, with clear dealer and distributor enquiry paths." },
  { label: "Manufacturers selling through dealers:", text: "support dealers and distributors with an online dealer enquiry page and local campaigns. A tiles dealer client of ours reported that our digital marketing reached new builders and dealers they could not reach before, and improved their local visibility with steady enquiries." },
];

const markets = [
  { label: "Local and regional buyers:", text: "use local search, Google Business Profile, local ads and relationships with dealers and wholesalers." },
  { label: "National buyers:", text: "build a strong website and SEO for product keywords, then add LinkedIn and targeted ads for distributors and retailers in key cities." },
  { label: "Export buyers:", text: "present your products professionally in English, show process and packaging information, and make it easy to request a quotation. Our blog on export website development covers many of these ideas in more detail." },
];

const enquirySteps = [
  "Reply quickly, ideally the same day, even if only to confirm receipt.",
  "Ask for the details needed to quote, such as product, quantity and destination.",
  "Share clear information, including lead time, packaging and sample policy.",
  "Record the source and status of each enquiry.",
  "Follow up politely if the buyer goes quiet.",
  "Review the numbers weekly and note which sources bring serious buyers.",
];

const process = [
  { label: "Discovery.", text: "We learn about your products, capacity, target buyers, markets and goals." },
  { label: "Audit.", text: "We review your website, product pages, search presence, social pages and any running ads." },
  { label: "Strategy.", text: "We decide priorities, such as a new catalogue website, product SEO, LinkedIn presence or a targeted campaign." },
  { label: "Foundation.", text: "We build or improve the website, product pages, RFQ forms and tracking." },
  { label: "Launch.", text: "We start content, search work and campaigns in stages." },
  { label: "Coordinate.", text: "We work with your sales or export team to improve the quality of enquiries and follow-up." },
  { label: "Report and improve.", text: "You receive a clear monthly report, and we adjust based on real data." },
];

const costFactors = [
  "The number of products and categories",
  "The condition of your current website and photography",
  "The amount of content, design and video required",
  "The markets you want to reach",
  "Whether you run paid campaigns, since ad spend is separate from service fees",
  "Competition for your key products",
  "Reporting and coordination needs",
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Experience with business websites:", text: "our portfolio includes e-commerce, retail, education and service platforms, and we publish guidance on export website development." },
  { label: "Website and marketing together:", text: "we build the website and run the marketing, so there are fewer gaps between design, development and campaigns." },
  { label: "A Moradabad team:", text: "we understand the manufacturing and handicraft trade of the city." },
  { label: "Clear reporting:", text: "we measure enquiries and customer actions, not only visits." },
  { label: "Honest expectations:", text: "we do not guarantee leads, orders or rankings. We promise careful work, clear tracking and steady improvement." },
];

const mistakes = [
  "Having no website, or one that looks outdated",
  "Using poor product photos",
  "Hiding prices or contact information with no clear way to enquire",
  "Listing certifications or claims that you cannot support",
  "Ignoring mobile users",
  "Spending on ads before the website can convert visitors",
  "Replying slowly to buyer enquiries",
  "Not tracking where enquiries come from",
];

const faqs = [
  { q: "What is digital marketing for manufacturers?", a: "It uses your website, search, LinkedIn, ads and content to help business buyers find and trust your products." },
  { q: "Does a manufacturer need a website?", a: "Yes. Buyers check websites to shortlist suppliers, so a clear catalogue site builds trust." },
  { q: "Can digital marketing help me find export buyers?", a: "It can help buyers discover you. We build professional pages and campaigns, but we cannot guarantee orders." },
  { q: "What is an RFQ form?", a: "It is a simple form where buyers request a quotation by sharing product, quantity and destination details." },
  { q: "Is LinkedIn useful for manufacturers?", a: "Yes. It helps you reach buyers, distributors and sourcing professionals with product and company updates." },
  { q: "Can you guarantee leads or rankings?", a: "No. We focus on visibility, trust and clear tracking, and do not promise guaranteed numbers." },
  { q: "How much does manufacturer marketing cost?", a: "Cost depends on products, content and ad spend. Share your goals for a clear proposal." },
  { q: "How soon will I see results?", a: "Ads can bring enquiries sooner. SEO and content build over months. We set realistic expectations after an audit." },
  { q: "Do you help with product photos and videos?", a: "We guide you on what to capture. We confirm professional shooting and editing arrangements at the start." },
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

const TitledBlocks = ({ items }) =>
  items.map((block) => (
    <div key={block.title} className="space-y-3">
      <h4 className={h4Class}>{block.title}</h4>
      <p>{block.text}</p>
    </div>
  ));

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Digital Marketing for Manufacturers in Moradabad
            </h2>

            <p>
              Moradabad is known across India and overseas for its brassware,
              metal handicrafts and a wide range of manufactured products. For
              many factories, the traditional route to new customers has been
              exhibitions, agents, dealers and word of mouth. Those still matter,
              but buyers have changed how they look for suppliers. Importers,
              distributors, retailers and procurement teams now search online,
              compare manufacturers, check websites and shortlist suppliers before
              they speak to anyone.
            </p>

            <p>
              Zentrix Infotech provides digital marketing for manufacturers in
              Moradabad. We help manufacturers present their products clearly,
              appear when buyers search, reach the right business audiences and
              handle enquiries in an organised way. Our office is at 12/11, Buddhi
              Vihar Phase 2, Moradabad, so we can meet your team and understand
              your products first-hand.
            </p>

            <h3 className={h3Class}>
              How Business Buyers Find and Choose Suppliers
            </h3>

            <p>
              A business buyer behaves differently from a shopper. Their decisions
              are slower, involve more people and carry more risk. A typical
              journey looks like this.
            </p>

            <ol className={olClass}>
              {buyerJourney.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <p>
              If your online presence is weak at any step, a buyer may never reach
              the next one. Good digital marketing supports every stage.
            </p>

            <h3 className={h3Class}>
              Our Digital Marketing Services for Manufacturers
            </h3>

            <p>
              Zentrix Infotech combines web development, UI/UX design, SEO, social
              media, paid ads and content, so your marketing rests on a strong
              website. Our homepage also includes a blog on how professional
              export website development helps Indian exporters attract
              international buyers, and our client list includes a Moradabad
              handicraft business among the logos shown.
            </p>

            <TitledBlocks items={serviceBlocks} />

            <h3 className={h3Class}>What a Manufacturer Website Must Show</h3>

            <PlainList items={websiteMustShow} />

            <p>
              Please display only real certifications and claims, and check that
              any export or compliance information is accurate and current.
            </p>

            <h3 className={h3Class}>Marketing Ideas by Type of Manufacturer</h3>

            <LabelList items={manufacturerTypes} />

            <h3 className={h3Class}>Reaching Buyers in Different Markets</h3>

            <LabelList items={markets} />

            <p>
              You do not need to start everywhere at once. Pick the market that
              matters most, then expand.
            </p>

            <h3 className={h3Class}>Handling Business Enquiries Well</h3>

            <p>
              Marketing brings enquiries, and business buyers judge you by how you
              respond.
            </p>

            <ol className={olClass}>
              {enquirySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p>
              Many manufacturers lose good enquiries simply because the reply came
              too late or was unclear.
            </p>

            <h3 className={h3Class}>Our Manufacturer Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>What Affects the Cost of Manufacturer Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              A strong website with well-photographed products is usually the best
              first investment, with campaigns added after.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>
              Common Manufacturer Marketing Mistakes to Avoid
            </h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Manufacturer Marketing in Moradabad</h3>

            <p>
              Tell us about your products, your target buyers and what you want to
              achieve, whether that is dealer enquiries, export orders or a
              stronger brand. We will suggest a practical first step.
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
                  to discuss your products.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/digital-marketing-for-manufacturers-in-moradabad"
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