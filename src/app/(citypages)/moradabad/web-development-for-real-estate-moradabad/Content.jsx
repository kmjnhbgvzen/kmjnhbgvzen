import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const mustDo = [
  { label: "Presents the project clearly.", text: "Buyers should understand location, type, size and highlights within seconds." },
  { label: "Builds trust.", text: "Real photos, honest details, builder information and contact options reassure first-time buyers." },
  { label: "Answers common questions.", text: "Price range guidance, layouts, amenities, possession details and approvals should be easy to find." },
  { label: "Captures serious enquiries.", text: "Forms, call buttons and WhatsApp options make it easy to reach you." },
  { label: "Supports follow-up.", text: "Enquiries should reach your team quickly so no buyer waits." },
  { label: "Works on mobile.", text: "Most property searches begin on a phone." },
];

const siteTypes = [
  { label: "Builder and developer websites.", text: "A company website showing your brand, completed projects, ongoing projects and contact details." },
  { label: "Single project websites.", text: "A dedicated site for one residential or commercial project, built to drive enquiries and site visits." },
  { label: "Plot and colony websites.", text: "Layout maps, plot availability, location advantages and enquiry forms for plotted developments." },
  { label: "Dealer and broker websites.", text: "Property listings with search, filters and contact options for agents and consultants." },
  { label: "Rental and PG websites.", text: "Listings for rooms, flats and shared accommodation with location and contact details." },
  { label: "Commercial property websites.", text: "Shops, offices and showrooms presented for business buyers and tenants." },
  { label: "Real estate landing pages.", text: "Focused pages for project launches, offers and advertising campaigns." },
];

const features = [
  { label: "Project pages.", text: "Overview, location, highlights, specifications and amenities in a clear layout." },
  { label: "Floor plans and unit details.", text: "Easy-to-read plans with sizes and layout information." },
  { label: "Photo and video gallery.", text: "Project images, site progress photos and walkthrough videos supplied by you." },
  { label: "Location map.", text: "A map and a list of nearby schools, hospitals, markets and transport so buyers understand the neighbourhood." },
  { label: "Property listings.", text: "Search and filters by type, size, location and budget for dealer and broker sites." },
  { label: "Enquiry and site visit forms.", text: "Short forms that ask only for the details your team needs." },
  { label: "Call and WhatsApp buttons.", text: "One-tap contact for visitors on mobile phones." },
  { label: "Brochure download.", text: "A downloadable brochure shared in exchange for contact details." },
  { label: "EMI or loan estimate tool.", text: "A simple calculator to help buyers think about budget." },
  { label: "Progress updates.", text: "A section showing construction updates for ongoing projects." },
  { label: "Virtual tour or 3D views.", text: "Added when you have the assets and want this feature." },
  { label: "Testimonials and awards.", text: "Real buyer feedback and recognitions, shown only when genuine." },
  { label: "Admin panel.", text: "A simple dashboard to update listings, availability, photos and offers." },
];

const design = [
  { label: "Strong visuals.", text: "Large, high-quality images that show the project at its best." },
  { label: "Clean layouts.", text: "Simple navigation so buyers can find details without confusion." },
  { label: "Honest presentation.", text: "Accurate information, clear fonts and consistent branding." },
  { label: "Visible contact options.", text: "Phone, WhatsApp and address that are never hard to find." },
  { label: "Mobile-first thinking.", text: "Layouts that look good and work smoothly on small screens." },
];

const journey = [
  { label: "Discover.", text: "The buyer finds the project through search, social media, an ad or a referral." },
  { label: "Understand.", text: "The page explains location, type, size and key benefits." },
  { label: "Compare.", text: "Floor plans, amenities and photos help the buyer picture the home." },
  { label: "Trust.", text: "Approvals, builder details and genuine feedback reduce doubt." },
  { label: "Enquire.", text: "A short form, call or WhatsApp message starts the conversation." },
  { label: "Visit.", text: "Your team follows up quickly and invites the buyer to the site." },
];

const seo = [
  "Clear page titles, descriptions and headings",
  "Separate pages for each project and key location",
  "Clean web addresses",
  "Image names and descriptions",
  "Fast loading pages",
  "A structure that search engines can understand",
];

const enquiryTips = [
  "Respond to enquiries as quickly as possible, ideally the same day.",
  "Decide who owns each enquiry in your team.",
  "Note the source of each lead, such as website, ad or referral.",
  "Call or message with helpful information, not only a sales pitch.",
  "Invite interested buyers to a site visit.",
];

const process = [
  { label: "Discovery.", text: "We learn about your project, buyers, location, competitors and goals." },
  { label: "Plan and quote.", text: "We list pages, features and timeline, and share a clear quotation." },
  { label: "Content and structure.", text: "We organise project details, photos, plans and key messages." },
  { label: "Design.", text: "You review layouts for desktop and mobile and share feedback." },
  { label: "Development.", text: "We build the site in stages so you can see progress." },
  { label: "Testing.", text: "We check forms, links, speed and different devices." },
  { label: "Launch.", text: "We take the website live and train your team to update it." },
  { label: "Support and growth.", text: "We stay available for updates, new projects and marketing support." },
];

const needs = [
  "Project name, logo and brand colours",
  "Location, project type, sizes and key highlights",
  "Floor plans, layouts and brochures",
  "High-quality photos, site images or videos",
  "Approval and registration details to display",
  "Contact details, WhatsApp number and site address",
  "Information on nearby landmarks and facilities",
  "Any offers or launch dates",
];

const mistakes = [
  { label: "Poor quality photos.", text: "Blurry or generic images reduce trust." },
  { label: "Hidden contact details.", text: "Make calling and messaging simple." },
  { label: "Long forms.", text: "Ask only for what your team needs." },
  { label: "Outdated availability.", text: "Show current information or clearly state that details are subject to change." },
  { label: "Ignoring mobile.", text: "Many buyers will never open the site on a computer." },
  { label: "Slow follow-up.", text: "An enquiry loses value with every hour of delay." },
  { label: "Unverified claims.", text: "Use only accurate details that you can support." },
];

const costFactors = [
  "Number of projects and pages",
  "Single project site versus listing portal",
  "Custom design versus a simpler layout",
  "Features such as search, calculators, galleries or tours",
  "Photos, video and content support",
  "Integrations with forms, WhatsApp or other tools",
  "Ongoing maintenance and updates",
];

const whyUs = [
  { label: "Local office.", text: "Visit us at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
  { label: "Experience.", text: "250+ projects, 270+ clients and a 4.7 out of 5 rating." },
  { label: "One team.", text: "Web development, UI/UX and digital marketing together." },
  { label: "Clear communication.", text: "Plain language, written scope and regular updates." },
  { label: "Support after launch.", text: "Help is available when you add projects or change details." },
];

const faqs = [
  { q: "What does a real estate website need?", a: "It needs clear project details, photos, location, floor plans, contact options and an enquiry form." },
  { q: "Can you build a website for a single project?", a: "Yes. We build dedicated project websites focused on enquiries and site visits." },
  { q: "Can you build a property listing website?", a: "Yes. We build listing sites with search, filters and contact options." },
  { q: "Will the website work on mobile phones?", a: "Yes. We design and test every site for phones, tablets and desktops." },
  { q: "Can I update listings and photos myself?", a: "Yes. We provide an easy admin panel and train your team." },
  { q: "Can you add a WhatsApp button and enquiry form?", a: "Yes. We add one-tap call, WhatsApp and short enquiry forms." },
  { q: "Can you add virtual tours?", a: "Yes, when you supply the 3D or video assets and want this feature." },
  { q: "Can you also run ads for my project?", a: "Yes. We offer SEO and digital marketing to bring buyers to your website." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates and help whenever you need them." },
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
              Web Development for Real Estate in Moradabad
            </h2>

            <p>
              Buying a home, plot or shop is one of the biggest decisions a
              family makes. Before they visit a site or call a dealer, most
              buyers search online. They look at project photos, locations,
              floor plans, amenities and reviews, usually on a phone. If your
              website is slow, unclear or hard to contact, serious buyers move
              to the next option.
            </p>

            <p>
              Zentrix Infotech is a web development company in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. Our web development service for real estate
              builds project websites, property listing sites and enquiry pages
              that present your project clearly, build trust and turn interest
              into site visits.
            </p>

            <h3 className={h3Class}>What a Real Estate Website Must Do</h3>

            <p>
              A property website is not only a brochure. It should help buyers
              decide and help your sales team follow up. A good one:
            </p>

            <LabelList items={mustDo} />

            <h3 className={h3Class}>Types of Real Estate Websites We Build</h3>

            <LabelList items={siteTypes} />

            <h3 className={h3Class}>Features We Can Build</h3>

            <LabelList items={features} />

            <p>
              You do not need all of these. We help you choose features that
              match your project and budget.
            </p>

            <h3 className={h3Class}>Design That Builds Trust</h3>

            <p>
              Property buyers respond to confidence and clarity. Our designs
              focus on:
            </p>

            <LabelList items={design} />

            <p>
              Our portfolio includes interior design studios such as Vasterior
              and Alluring Glimpses, where visual presentation is central. The
              same design discipline helps real estate sites feel polished and
              credible.
            </p>

            <h3 className={h3Class}>Trust, Approvals and Compliance</h3>

            <p>
              Real estate buyers care about legal clarity. Your website should
              show approvals, registration details and other information that
              the law and good practice require. Rules, including those relating
              to RERA, can change, so we recommend that you confirm current
              requirements with your legal advisor and share the correct details
              with us. We will place them clearly on the site.
            </p>

            <p>
              Only publish claims, awards and certifications you can prove.
              Honest information protects your reputation and helps buyers
              decide with confidence.
            </p>

            <h3 className={h3Class}>From Visitor to Site Visit</h3>

            <p>
              A real estate website succeeds when interest becomes a visit. We
              plan the buyer journey with this in mind:
            </p>

            <LabelList items={journey} ordered />

            <p>
              Because Zentrix also offers digital marketing, we can connect your
              website to ads, search and social media so that more of the right
              people reach the page. One of our clients in the real estate
              space, Park Square, shared that our digital marketing helped
              attract property buyers, generated quality leads and increased
              footfall at the site.
            </p>

            <h3 className={h3Class}>Speed and Mobile Experience</h3>

            <p>
              Property sites carry many images, which can slow pages down. We
              balance quality and speed by sizing images properly, keeping the
              structure clean and testing on mobile networks. A faster site
              keeps buyers on the page and supports better search visibility.
            </p>

            <h3 className={h3Class}>SEO for Real Estate Websites</h3>

            <p>
              Buyers search for terms such as flats, plots and shops in a city
              or area. We prepare your website with:
            </p>

            <PlainList items={seo} />

            <p>
              Search results depend on many factors, so we do not promise
              specific rankings. We build a strong foundation, and ongoing SEO
              can help you reach more local buyers.
            </p>

            <h3 className={h3Class}>Handling Enquiries Well</h3>

            <p>
              A great website cannot make up for slow follow-up. We suggest:
            </p>

            <PlainList items={enquiryTips} />

            <p>
              We can connect your forms to email, WhatsApp or other tools so
              that enquiries reach your team without delay.
            </p>

            <h3 className={h3Class}>Our Web Development Process</h3>

            <LabelList items={process} ordered />

            <p>Each stage ends with your approval, so you stay in control.</p>

            <h3 className={h3Class}>What We Need From You</h3>

            <PlainList items={needs} />

            <p>
              If you are still preparing materials, we can guide you on what to
              collect first.
            </p>

            <h3 className={h3Class}>Common Real Estate Website Mistakes</h3>

            <LabelList items={mistakes} />

            <h3 className={h3Class}>What Affects the Cost</h3>

            <p>
              We quote after understanding your project, because every site is
              different. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Share your project details and budget, and we will suggest a
              practical plan.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix in Moradabad</h3>

            <LabelList items={whyUs} />

            <p>
              Call{" "}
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
              </a>{" "}
              or email{" "}
              <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                info@zentrixinfotech.com
              </a>
              . Tell us about your project and we will plan the right website.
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
              currentSlug="/moradabad/web-development-for-real-estate-in-moradabad"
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