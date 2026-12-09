import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const audience = [
  "Wholesalers and distributors supplying shops, dealers or institutions",
  "Retail traders with a physical shop who also want online customers",
  "Dealers and stockists for brands and manufacturers",
  "Suppliers of building materials, hardware, electrical items, tiles and fittings",
  "Traders in food items, groceries, spices and daily-use products",
  "Traders in textiles, home furnishing, decor and gifts",
  "Suppliers who sell to both businesses and individual customers",
];

const searchBehaviours = [
  { label: "They search for a product plus a place.", text: "For example, a dealer or contractor might search for a product type in Moradabad or a nearby city, then check who shows up." },
  { label: "They compare quickly.", text: "They open several websites, look at the range and decide who seems reliable before making a call." },
  { label: "They use WhatsApp.", text: "Most trade conversations end up on WhatsApp, where buyers ask for rates, availability and photos." },
  { label: "They trust proof.", text: "Photos of your shop and stock, a visible address, a working phone number and real reviews all help a new buyer feel comfortable." },
  { label: "They remember who answers fast.", text: "Quick, clear replies often decide who wins the order." },
];

const serviceBlocks = [
  { title: "Product Catalogue Website", text: "A clear website works like a showroom that is open all day. We design fast, mobile-friendly sites with product categories, brands, photos, specifications, minimum order information where you want to share it, shop and warehouse details, contact options and an enquiry form. Whether you share rates openly or on request is your choice, and we design the page around it." },
  { title: "Google Business Profile and Local Search", text: "A complete, verified profile for your shop, godown or office helps customers find you on Google Search and Maps, see your timings and photos, call you and get directions. This is often the fastest way for a local trader to improve visibility." },
  { title: "Search Engine Optimization (SEO)", text: "We help buyers find you when they search for products, brands and suppliers. This covers product and category pages, local keywords in English, Hindi and Hinglish, image optimisation and technical health of the website. SEO builds over time, and we make no ranking promises." },
  { title: "Social Media Marketing", text: "Facebook and Instagram help you show new arrivals, offers, stock updates, shop visits and customer moments. For traders, a steady, practical feed often works better than complicated creative ideas." },
  { title: "Paid Advertising", text: "Search and social ads can reach buyers in a chosen area, such as dealers and contractors in nearby cities or retail customers in Moradabad. We build campaigns around specific products, new arrivals, festival offers or dealer enquiries, and send clicks to a clear page with a simple form." },
  { title: "WhatsApp Catalogue and Follow-Up Support", text: "We help you organise your catalogue and a simple reply routine for WhatsApp. Broadcast messages should be sent only to people who have agreed to receive them." },
  { title: "Content Marketing", text: "Product buying guides, comparison pages and answers to common customer questions help you appear for more searches and earn trust. Product claims should be checked by your team before publication." },
  { title: "Enquiry Tracking and Reporting", text: "We track calls, forms, WhatsApp messages and website actions, and show which sources bring serious buyers, so you can invest where it pays." },
];

const traderTypes = [
  { label: "Wholesalers and distributors:", text: "build a catalogue website with category pages, a dealer enquiry form and a clear explanation of how new customers can start ordering." },
  { label: "Dealers and stockists:", text: "highlight the brands you carry, the range you stock, your service area and your delivery options. Add local search and social campaigns for your city and nearby towns." },
  { label: "Building material and hardware traders:", text: "show product ranges, brands and project examples, and reach builders, contractors and homeowners through local ads and search. Our tiles dealer client saw better local visibility and steady enquiries through social media and search." },
  { label: "Retail traders with shops:", text: "use Google Maps, social media offers and festival campaigns to bring in footfall. Our pharmacy client told us that people now discover them through search and social ads, and that orders and footfall have grown steadily." },
  { label: "Food, spice and grocery traders:", text: "show quality, sourcing and packaging, and consider online ordering for regular customers. Our spice e-commerce client described their site as easy for customers to browse and order from." },
  { label: "Textile, decor and gift traders:", text: "use seasonal collections and festival campaigns with strong photos and simple ordering options." },
  { label: "Franchise and multi-store traders:", text: "run campaigns for new store openings and franchise enquiries. A retail franchise client reported quality franchise enquiries and stronger brand visibility across Delhi NCR after our campaigns." },
];

const starterKit = [
  "A verified Google Business Profile with correct address, timings, phone number, photos and product categories.",
  "A simple website or catalogue page with your product range and a clear way to contact you.",
  "A tidy WhatsApp Business setup with a catalogue, a greeting and quick replies.",
  "A steady social media habit, such as three to four posts a week covering new arrivals, offers and customer moments.",
  "A way to record enquiries, even a simple sheet showing date, source, product, name and status.",
];

const outsideCity = [
  "Choose one or two nearby cities or regions to focus on first",
  "Create pages for your main product categories and the areas you supply",
  "Run small search and social campaigns aimed at dealers and contractors in those places",
  "Offer clear delivery and ordering information",
  "Follow up quickly on every enquiry",
  "Collect feedback and references from existing customers, with their permission",
];

const enquirySteps = [
  "Reply quickly to calls, WhatsApp messages and forms.",
  "Ask for the information needed to quote, such as product, quantity and delivery location.",
  "Share clear details on availability, delivery and payment terms.",
  "Record the source and status of every enquiry.",
  "Follow up politely if a buyer goes quiet.",
  "Review the numbers weekly and see which sources bring real orders.",
];

const process = [
  { label: "Discovery.", text: "We learn about your products, customers, area and goals." },
  { label: "Audit.", text: "We review your Google profile, website, social pages, WhatsApp setup and any running ads." },
  { label: "Strategy.", text: "We decide priorities, such as local search, a catalogue site, dealer campaigns or social media." },
  { label: "Foundation.", text: "We build or improve the profile, pages and tracking that marketing depends on." },
  { label: "Launch.", text: "We start content and campaigns in stages." },
  { label: "Coordinate.", text: "We work with you or your team on photos, offers and stock updates." },
  { label: "Report and improve.", text: "You receive a clear monthly report, and we adjust based on real enquiry data." },
];

const costFactors = [
  "The number of products and categories",
  "The condition of your current website, listings and photos",
  "The area you want to cover",
  "The amount of content and design needed",
  "Whether you run paid ads, since ad spend is separate from service fees",
  "Competition for your key products",
  "Reporting and coordination needs",
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Trade and retail experience:", text: "our clients include a tiles and bath fittings dealer, a pharmacy, a retail franchise and an online spice store." },
  { label: "Website and marketing together:", text: "we build the website and run the marketing, so there are fewer gaps between design, development and campaigns." },
  { label: "A Moradabad team:", text: "we understand local markets, festivals and buying habits." },
  { label: "Practical approach:", text: "we keep plans simple and tied to enquiries and orders." },
  { label: "Honest expectations:", text: "we do not guarantee orders, footfall or rankings. We promise careful work, clear tracking and steady improvement." },
];

const mistakes = [
  "Depending only on word of mouth and old contacts",
  "Leaving the Google profile unverified or outdated",
  "Using blurry or inconsistent product photos",
  "Sending broadcast messages to people who did not agree to receive them",
  "Running ads with no landing page or enquiry process",
  "Replying slowly to new enquiries",
  "Making offers that cut into margins without a plan",
  "Not recording where enquiries come from",
];

const faqs = [
  { q: "What is digital marketing for traders?", a: "It uses Google, your website, social media, ads and WhatsApp to help buyers find you and enquire." },
  { q: "Which traders can use these services?", a: "Wholesalers, distributors, dealers, retailers and suppliers of products can all benefit." },
  { q: "Do I need a website as a trader?", a: "A simple catalogue website builds trust and helps new buyers find your range. Google Business Profile is a strong first step." },
  { q: "Can I reach customers outside Moradabad?", a: "Yes. We focus on a few target cities first with local pages, search ads and social campaigns." },
  { q: "Can you guarantee orders or rankings?", a: "No. We focus on visibility, trust and clear tracking, and do not promise guaranteed numbers." },
  { q: "Can you help with WhatsApp catalogues?", a: "Yes. We help organise your catalogue and replies. Broadcasts go only to people who have agreed." },
  { q: "How much does trader marketing cost?", a: "Cost depends on products, content and ad spend. Share your goals for a clear proposal." },
  { q: "How soon will I see results?", a: "Ads can bring enquiries sooner. SEO and content build over months. We set realistic expectations after an audit." },
  { q: "Do I have to show prices online?", a: "No. You can show rates openly or on request. We design the pages around your choice." },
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
              Digital Marketing for Traders in Moradabad
            </h2>

            <p>
              Trade has always been the backbone of the markets of Moradabad.
              Wholesalers, distributors, dealers, retailers and suppliers have
              built businesses on relationships, trust and years of experience.
              Those strengths still matter. What has changed is how new customers
              find you. A shop owner in another town, a builder looking for a
              dealer or a retailer searching for a reliable supplier will often
              start on Google or social media, and they will quietly pass over a
              business they cannot find or cannot judge.
            </p>

            <p>
              Zentrix Infotech provides digital marketing for traders in
              Moradabad. We help traders show their product range clearly, appear
              when buyers search, reach new dealers and customers and keep a
              record of every enquiry. Our office is at 12/11, Buddhi Vihar Phase
              2, Moradabad, so we can meet you at your shop or office and
              understand your business first-hand.
            </p>

            <h3 className={h3Class}>Who This Page Is For</h3>

            <p>
              This page is written for traders who sell products rather than
              services. That includes:
            </p>

            <PlainList items={audience} />

            <p>
              If you buy goods in volume and sell them on, digital marketing can
              help you reach more buyers without losing the personal touch that
              built your business.
            </p>

            <h3 className={h3Class}>How Trade Customers Search Today</h3>

            <p>Trade buyers behave in a few common ways.</p>

            <LabelList items={searchBehaviours} />

            <p>
              Digital marketing should support all of this, from first search to
              repeat order.
            </p>

            <h3 className={h3Class}>Our Digital Marketing Services for Traders</h3>

            <p>
              Zentrix Infotech combines web development, UI/UX design, SEO, social
              media, paid ads and content, so your marketing rests on a strong
              digital base. Our homepage includes feedback from a tiles and bath
              fittings dealer who told us our digital marketing helped them reach
              new builders and dealers they could not reach earlier, improved
              their local visibility and brought a steady flow of enquiries
              through social media and search.
            </p>

            <TitledBlocks items={serviceBlocks} />

            <h3 className={h3Class}>Marketing Ideas by Type of Trader</h3>

            <LabelList items={traderTypes} />

            <h3 className={h3Class}>A Simple Digital Starter Kit for Traders</h3>

            <p>
              You do not need to do everything at once. Many traders can begin
              with five foundations.
            </p>

            <ol className={olClass}>
              {starterKit.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p>Once these are in place, ads and SEO can build on them.</p>

            <h3 className={h3Class}>
              Reaching Dealers and Business Customers Outside Moradabad
            </h3>

            <p>
              Many traders want customers beyond their own city. A practical
              approach is to:
            </p>

            <PlainList items={outsideCity} />

            <p>
              This steady approach usually works better than trying to reach the
              whole country at once.
            </p>

            <h3 className={h3Class}>Handling Trade Enquiries Well</h3>

            <p>
              Marketing brings the enquiry, and trade buyers judge you by how you
              respond.
            </p>

            <ol className={olClass}>
              {enquirySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p>
              Many traders lose good enquiries because messages were missed or
              replies came late.
            </p>

            <h3 className={h3Class}>Our Trader Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>What Affects the Cost of Trader Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Starting with a strong Google profile and a simple catalogue, then
              adding campaigns, is usually the most practical path.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Trader Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Trader Marketing in Moradabad</h3>

            <p>
              Tell us about your products, your customers and what you want more
              of, whether that is dealer enquiries, shop footfall or steady repeat
              orders. We will suggest a practical first step.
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
                  to discuss your business.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/digital-marketing-for-traders-in-moradabad"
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