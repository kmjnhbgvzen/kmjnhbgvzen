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
  { label: "Research.", text: "They search for terms such as flats in Moradabad, plots near a locality or the name of a builder, and browse listings and project pages." },
  { label: "Compare.", text: "They look at location, price range, amenities, layout, builder reputation and nearby facilities." },
  { label: "Verify.", text: "They look for proof, including photos, videos, past projects, reviews, legal and registration information and how the builder communicates." },
  { label: "Enquire.", text: "They call, send a WhatsApp message or fill in a form to get details and ask for a visit." },
  { label: "Visit and decide.", text: "The site visit, the honesty of the sales team and follow-up often decide the outcome." },
];

const serviceBlocks = [
  { title: "Project Website and Landing Pages", text: "Every serious project benefits from a clear website or dedicated landing page. We design fast, mobile-friendly pages with project overview, location map, layouts, amenities, gallery, walkthrough videos, builder profile, enquiry form and click-to-call and WhatsApp buttons." },
  { title: "Search Engine Optimization (SEO)", text: "We help buyers find your projects when they search for properties in Moradabad and nearby localities. This covers keywords in English, Hindi and Hinglish, project and locality pages, technical health of the website and local search signals. SEO builds over time, and we make no ranking promises." },
  { title: "Google Business Profile and Local Search", text: "A verified, accurate profile for your office, sales gallery or project site helps buyers find you on Google Search and Maps, get directions and call in one tap." },
  { title: "Facebook and Instagram Ads", text: "Social ads can reach buyers by location, age group and interests. We set up campaigns for launches, new phases, ready-to-move inventory, festive offers and site visit events, and send clicks to a focused landing page with a short form." },
  { title: "Search Ads", text: "Search ads reach people who are actively looking for property. We structure campaigns by project type and location and track the calls and forms they generate." },
  { title: "Social Media and Video", text: "Photos, drone views, construction updates, walkthroughs and customer moments help buyers trust that your project is real and progressing. We plan content, design posts and support short videos. If a project needs professional shooting or editing, we confirm the scope at the start." },
  { title: "Content Marketing", text: "Guides on buying property, understanding documents at a general level, locality information and home loan basics help buyers and build your authority. Legal and financial content should be checked by a qualified professional before publication." },
  { title: "Lead Tracking and Follow-Up Support", text: "We track calls, forms, WhatsApp messages and website actions, and help you see which sources bring serious buyers. We also help prepare simple follow-up flows, using WhatsApp only with the agreement of the buyer." },
  { title: "Reporting", text: "You receive clear reports that explain enquiries by source, campaign activity, spend and recommended next steps." },
];

const projectStages = [
  { label: "Pre-launch:", text: "build interest with a teaser landing page, a registration of interest form and clear information about the location and plan. Keep claims honest and avoid promising what is not yet confirmed." },
  { label: "Launch:", text: "run search and social campaigns, announce the project through content and invite buyers to site visits or launch events." },
  { label: "Active sales:", text: "keep showing construction progress, availability, offers and customer visits, and keep the website and listings up to date." },
  { label: "Near completion and ready-to-move:", text: "highlight possession readiness, nearby facilities and the finished look through photos and videos." },
  { label: "After handover:", text: "invite satisfied owners to share feedback, and use their permission-based stories to support future projects." },
];

const businessTypes = [
  { label: "Builders and developers:", text: "project websites, brand pages, walkthrough videos, site visit campaigns and a clear track record section." },
  { label: "Plot and colony promoters:", text: "location maps, layout plans, development progress, nearby landmarks and enquiry forms for plot bookings." },
  { label: "Commercial property and shop owners:", text: "pages that highlight footfall, location advantages, size options and business suitability to attract retailers and offices." },
  { label: "Property dealers and consultants:", text: "a professional website, verified listings, local search presence and a steady content schedule that shows market knowledge." },
  { label: "Rental and PG owners:", text: "clear photos, area details, house rules and simple contact options for tenants and students." },
];

const buyerNeeds = [
  "Clear project name, location and a map",
  "Honest details about unit types, sizes and amenities",
  "Real photos and videos, not only artist renderings",
  "Builder profile and past projects",
  "Registration and approval information, where applicable, displayed as required by current real estate regulations",
  "Honest payment and pricing information, where you are able to share it",
  "Easy ways to call, message or book a visit",
];

const visitSteps = [
  "Respond to every enquiry as quickly as possible, ideally the same day.",
  "Ask a few basic questions, such as budget range, preferred unit type and timeline.",
  "Share the right details, not a flood of brochures.",
  "Offer a clear site visit slot and send a gentle reminder.",
  "Record the source and status of each lead.",
  "Follow up respectfully after the visit.",
  "Review the numbers weekly with your sales team.",
];

const process = [
  { label: "Discovery.", text: "We understand your project, location, buyer profile, offers and goals." },
  { label: "Audit.", text: "We review your website, listings, Google presence, social pages and any running ads." },
  { label: "Strategy.", text: "We decide priorities for the current project stage, such as a launch page, local search or a site visit campaign." },
  { label: "Foundation.", text: "We build or improve the landing page, listings and tracking." },
  { label: "Launch.", text: "We start campaigns in stages and watch early response closely." },
  { label: "Coordinate.", text: "We work with your sales team to improve the quality of leads and follow-up." },
  { label: "Report and improve.", text: "You receive a clear report each month, and we adjust based on real data." },
];

const costFactors = [
  "The number of projects and their stage",
  "The condition of your current website and listings",
  "The amount of content, design and video required",
  "Advertising spend, which is separate from service fees",
  "Competition in your locality and price range",
  "Reporting and coordination needs",
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Real estate feedback:", text: "a real estate client reported quality leads and higher footfall at the site after our digital marketing work." },
  { label: "Website and marketing together:", text: "we build the pages and run the campaigns, so there are fewer gaps between design, development and advertising." },
  { label: "A Moradabad team:", text: "we understand local buyers, localities and seasons." },
  { label: "Honest communication:", text: "we avoid misleading claims and encourage clear, accurate project information." },
  { label: "Honest expectations:", text: "we do not guarantee leads, sales or rankings. We promise careful work, clear tracking and steady improvement." },
];

const mistakes = [
  "Running ads without a clear landing page",
  "Using only artist renderings and no real photos",
  "Making claims about approvals, returns or price rises that you cannot support",
  "Leaving enquiries unanswered for a day or more",
  "Targeting everyone instead of a defined buyer group",
  "Not tracking which source brings genuine site visits",
  "Letting the website and listings fall out of date",
  "Using customer photos or reviews without permission",
];

const faqs = [
  { q: "What is digital marketing for real estate?", a: "It uses websites, search, ads, social media and content to help buyers find your projects and enquire." },
  { q: "Which service works best for property marketing?", a: "A clear project page with search and social ads works well for many projects. We recommend based on your stage." },
  { q: "Can you generate leads for my project?", a: "We run campaigns to bring enquiries. We cannot guarantee lead numbers, site visits or sales." },
  { q: "Do I need a separate website for each project?", a: "A dedicated landing page or microsite for each major project usually works better than a single combined page." },
  { q: "Are ads allowed for real estate projects?", a: "Yes, but follow platform policies and current real estate regulations, including displaying required registration details." },
  { q: "Do you work with plot and colony promoters?", a: "Yes. We adjust the plan for plots, apartments, commercial property and rentals." },
  { q: "How much does real estate digital marketing cost?", a: "Cost depends on projects, content and ad spend. Share your goals for a clear proposal." },
  { q: "How soon will I get enquiries?", a: "Ads can bring enquiries sooner. SEO and content build over months. We set realistic expectations after an audit." },
  { q: "Can you help my sales team follow up?", a: "Yes. We help set up simple lead tracking and follow-up flows." },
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
              Digital Marketing for Real Estate in Moradabad
            </h2>

            <p>
              Buying property is one of the biggest financial decisions most
              families make, and almost every one of those decisions now begins
              online. People search for flats, plots, villas, shops and rentals on
              their phones, compare projects, check locations on maps, read
              reviews and watch walkthrough videos long before they contact a
              developer. If your project is hard to find or your information is
              unclear, buyers move on to the next option.
            </p>

            <p>
              Zentrix Infotech provides digital marketing for real estate in
              Moradabad. We help builders, developers, colony promoters, property
              dealers and consultants build trust online, attract serious buyers
              and turn interest into site visits. Our office is at 12/11, Buddhi
              Vihar Phase 2, Moradabad, so we can meet your sales team and discuss
              your project in person.
            </p>

            <h3 className={h3Class}>How Property Buyers Search Today</h3>

            <p>
              A typical property buyer moves through several stages, and each
              needs a different kind of marketing.
            </p>

            <ol className={olClass}>
              {buyerJourney.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <p>
              Digital marketing should help at every stage, and the sales process
              should be ready to handle the enquiries that marketing creates.
            </p>

            <h3 className={h3Class}>Our Digital Marketing Services for Real Estate</h3>

            <p>
              Zentrix Infotech combines web development, UI/UX design, SEO, social
              media, paid ads and content, so your property marketing sits on a
              strong digital base. Our homepage includes feedback from a real
              estate client who said our digital marketing team helped attract
              property buyers, generated quality leads and increased footfall at
              the site.
            </p>

            <TitledBlocks items={serviceBlocks} />

            <h3 className={h3Class}>Marketing by Project Stage</h3>

            <p>Property marketing changes as a project moves forward.</p>

            <LabelList items={projectStages} />

            <h3 className={h3Class}>
              Marketing Ideas for Different Real Estate Businesses
            </h3>

            <LabelList items={businessTypes} />

            <h3 className={h3Class}>What Buyers Need to See Before They Call</h3>

            <PlainList items={buyerNeeds} />

            <p>
              Please check the current Real Estate Regulatory Authority rules for
              advertising requirements, such as displaying a registration number,
              before you publish any campaign.
            </p>

            <h3 className={h3Class}>Turning Leads into Site Visits</h3>

            <p>
              Real estate marketing succeeds when enquiries become visits. A
              simple process helps.
            </p>

            <ol className={olClass}>
              {visitSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p>
              Many projects lose buyers because enquiries wait too long, not
              because marketing failed.
            </p>

            <h3 className={h3Class}>Our Real Estate Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>What Affects the Cost of Real Estate Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              A focused plan for one project at a time often works better than
              spreading a small budget over many.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Real Estate Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Real Estate Marketing in Moradabad</h3>

            <p>
              Tell us about your project, your target buyers and what you want to
              achieve, whether that is launch enquiries, site visits or steady
              sales. We will suggest a practical first step.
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
                  to discuss your project.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/digital-marketing-for-real-estate-in-moradabad"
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