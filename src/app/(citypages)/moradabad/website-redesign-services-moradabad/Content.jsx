import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const signs = [
  "Does the site look outdated compared with your competitors?",
  "Is it hard to use on a mobile phone, with tiny text or buttons that are hard to tap?",
  "Does it load slowly?",
  "Do visitors struggle to find your phone number, WhatsApp or enquiry form?",
  "Is the information old, with wrong services, prices or contact details?",
  "Is it difficult for you to update text and images?",
  "Do you get few enquiries even though people visit?",
  "Has your business changed, with new services, a new brand or a new audience?",
  "Does the site look different from your brand on social media, visiting cards and signboards?",
  "Does it feel insecure, with browser warnings or broken pages?",
];

const services = [
  { label: "Visual redesign.", text: "A fresh, modern look that matches your brand and builds trust." },
  { label: "UI/UX improvement.", text: "Better layouts, navigation and page flow so visitors find what they need quickly." },
  { label: "Mobile-first redesign.", text: "A site that is comfortable to read and use on phones, tablets and desktops." },
  { label: "Speed improvement.", text: "Lighter pages, better images and cleaner structure for faster loading." },
  { label: "Content restructuring.", text: "Clearer headings, simpler language and better organisation of services and products." },
  { label: "SEO-safe redesign.", text: "A plan to protect your current search visibility while improving structure, titles and descriptions." },
  { label: "Ecommerce redesign.", text: "Better product pages, categories, cart and checkout for online stores." },
  { label: "Conversion improvement.", text: "Clear calls to action, call and WhatsApp buttons and simpler enquiry forms." },
  { label: "Security and maintenance upgrade.", text: "Cleaner setup, secure connections and regular care." },
  { label: "Migration support.", text: "Moving your site to a better setup when needed, with careful handling of pages and links." },
];

const checks = [
  { label: "Design and branding.", text: "Does the look match your business today?" },
  { label: "Navigation and structure.", text: "Can visitors find services, products and contact options easily?" },
  { label: "Mobile experience.", text: "How does the site behave on different screen sizes?" },
  { label: "Speed.", text: "Which pages and images slow it down?" },
  { label: "Content.", text: "What is useful, what is outdated and what is missing?" },
  { label: "SEO basics.", text: "Which pages already attract visitors, and how must we protect them?" },
  { label: "Enquiry path.", text: "Where do visitors drop off before contacting you?" },
  { label: "Security and technical health.", text: "Are there broken links, warnings or old components?" },
  { label: "Analytics.", text: "What does the available data say about visitor behaviour?" },
];

const precautions = [
  "Keep a record of existing pages and web addresses.",
  "Retain the content and pages that already bring visitors.",
  "Set up redirects when a page address changes, so old links lead to the right new page.",
  "Keep titles, headings and descriptions clear and relevant.",
  "Check the new site for broken links and missing pages before launch.",
  "Review performance after launch and fix problems quickly.",
];

const process = [
  { label: "Discovery and review.", text: "We study your current site, goals, customers and competitors." },
  { label: "Recommendation and quote.", text: "We explain what to keep, change or add, and share a clear quotation." },
  { label: "Content and structure plan.", text: "We decide which pages stay, which merge and which are new." },
  { label: "Design.", text: "You review new layouts for desktop and mobile and share feedback." },
  { label: "Development.", text: "We build the new site in stages so you can see progress." },
  { label: "Testing.", text: "We check speed, forms, links, security basics and different devices." },
  { label: "Careful launch.", text: "We handle redirects, final checks and a smooth switch to the new site." },
  { label: "Post-launch support.", text: "We watch for issues and stay available for improvements." },
];

const deliver = [
  { label: "A clearer message.", text: "Visitors understand what you do and why to choose you within seconds." },
  { label: "Better mobile experience.", text: "Text, buttons and images work comfortably on small screens." },
  { label: "Faster pages.", text: "Visitors reach the content they want without waiting." },
  { label: "More ways to contact you.", text: "Call, WhatsApp and enquiry options are easy to find." },
  { label: "Stronger trust.", text: "Professional design, real details, reviews and clear policies reassure new customers." },
  { label: "Easier updates.", text: "You can change text, images and offers without technical help." },
  { label: "Room to grow.", text: "New pages, products and features can be added without another full rebuild." },
];

const ideas = [
  { label: "Exporters and manufacturers.", text: "Organise catalogues, show product details clearly and add quote request forms for buyers." },
  { label: "Hospitals and clinics.", text: "Simplify service pages, introduce doctors and make appointment options obvious." },
  { label: "Schools and institutes.", text: "Present courses, admissions and notices in a tidy structure." },
  { label: "Retail and ecommerce sellers.", text: "Improve categories, product pages and checkout so more visitors complete orders." },
  { label: "Interior, wedding and event businesses.", text: "Use strong visuals and project galleries to show the quality of your work." },
  { label: "Real estate and service businesses.", text: "Make project details and enquiry options clear so serious buyers contact you." },
  { label: "Startups and growing brands.", text: "Upgrade an early website to match a stronger brand and larger plans." },
];

const mistakes = [
  { label: "Changing everything at once.", text: "Keep what works, such as clear content and pages that attract visitors." },
  { label: "Ignoring mobile.", text: "Design for phones first, because most visitors use them." },
  { label: "Forgetting redirects.", text: "Old links should lead to the right new pages." },
  { label: "Following trends blindly.", text: "Heavy animations and fancy effects can slow the site and confuse visitors." },
  { label: "Losing content.", text: "Back up everything before changes begin." },
  { label: "Skipping testing.", text: "Check forms, buttons and pages before launch." },
  { label: "No plan after launch.", text: "Monitor the site and keep improving it." },
];

const costFactors = [
  "Number of pages",
  "Level of new design work",
  "Amount of content to rewrite or reorganise",
  "Features to add, such as ecommerce, bookings or logins",
  "Migration and redirect work",
  "Ongoing maintenance and support",
];

const whyUs = [
  { label: "Local office.", text: "Visit us at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
  { label: "Experience.", text: "250+ projects, 270+ clients and a 4.7 out of 5 rating." },
  { label: "One team.", text: "Web development, UI/UX, mobile apps, cloud and digital marketing together." },
  { label: "Honest advice.", text: "We recommend a redesign or a rebuild based on what your business needs." },
  { label: "Support after launch.", text: "Help is available whenever you need changes." },
];

const faqs = [
  { q: "What is website redesign?", a: "It means improving your website look, layout, speed and mobile experience while keeping what already works." },
  { q: "How do I know if I need a redesign?", a: "Look for outdated design, slow pages, poor mobile use, few enquiries or hard-to-update content." },
  { q: "Will a redesign affect my Google rankings?", a: "A careful redesign protects existing pages with redirects and clean structure. We cannot promise exact rankings." },
  { q: "How long does a redesign take?", a: "It depends on the size of your site. We confirm the timeline in your quote." },
  { q: "Can you keep my existing content?", a: "Yes. We keep useful content and improve or replace what is outdated." },
  { q: "Can you make my old website mobile friendly?", a: "Yes. We redesign it to work well on phones, tablets and desktops." },
  { q: "Will I own the new website?", a: "Yes. We agree ownership of the website and content in writing." },
  { q: "Can you redesign an ecommerce store?", a: "Yes. We improve product pages, categories, cart and checkout." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates and further improvements when you need them." },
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
              Website Redesign Services in Moradabad
            </h2>

            <p>
              Your website may have served you well when it launched. Over time,
              customers change, phones get bigger, search engines update and
              your business grows. An old website that once looked sharp can
              start to feel slow, dated and confusing. Visitors notice, and many
              leave without calling, ordering or booking.
            </p>

            <p>
              A website redesign gives your online presence a fresh start
              without throwing away what already works. Zentrix Infotech is a
              web development company in Moradabad, Uttar Pradesh. We have
              delivered 250+ projects for 270+ clients and hold a 4.7 out of 5
              rating. Our website redesign services improve how your site looks,
              loads, works on mobile phones and turns visitors into enquiries.
            </p>

            <h3 className={h3Class}>Signs Your Website Needs a Redesign</h3>

            <p>
              Ask yourself these questions. If you answer yes to several, a
              redesign is worth considering.
            </p>

            <PlainList items={signs} />

            <p>
              A redesign is not about changing for the sake of change. It is
              about fixing the things that cost you customers.
            </p>

            <h3 className={h3Class}>Redesign or Rebuild: What Is the Difference?</h3>

            <p>
              <strong>Redesign</strong> means improving the look, layout,
              navigation and user experience while keeping the useful parts of
              the current site, such as content and structure that already work.
            </p>

            <p>
              <strong>Rebuild</strong> means starting again from the ground up,
              often because the technology is outdated, the site is hard to
              maintain or the business needs features the old foundation cannot
              support.
            </p>

            <p>
              We review your current site first and tell you honestly which
              approach fits. Sometimes a focused redesign is enough. Sometimes a
              rebuild will save you money in the long run. We recommend the
              option that serves your goals, not the bigger project.
            </p>

            <h3 className={h3Class}>Our Website Redesign Services</h3>

            <LabelList items={services} />

            <h3 className={h3Class}>What We Check Before We Redesign</h3>

            <p>
              We begin with a review so that the redesign solves real problems.
            </p>

            <LabelList items={checks} />

            <p>
              You receive a plain-language summary of what we found and what we
              recommend.
            </p>

            <h3 className={h3Class}>Protecting Your Search Visibility</h3>

            <p>
              Many business owners worry that a redesign will hurt their Google
              rankings. A careless one can. A careful one does not have to. We
              take these precautions:
            </p>

            <PlainList items={precautions} />

            <p>
              No one can promise exact search results, because many factors
              affect rankings. Our approach is to avoid unnecessary risk and
              improve the foundation.
            </p>

            <h3 className={h3Class}>Our Website Redesign Process</h3>

            <LabelList items={process} ordered />

            <p>You approve each stage, so there are no surprises.</p>

            <h3 className={h3Class}>What a Good Redesign Should Deliver</h3>

            <LabelList items={deliver} />

            <h3 className={h3Class}>Redesign Ideas for Moradabad Businesses</h3>

            <LabelList items={ideas} />

            <h3 className={h3Class}>Our Experience</h3>

            <p>
              Our portfolio shows the range of websites we have built. The
              Buyzaar Mart is a retail franchise platform with a multi-category
              online store and delivery management. PS Decor presents wedding
              and event design. Vasterior and Alluring Glimpses showcase
              interior design work. KDEDU serves an education group, and
              HerbsFox sells herbs, spices and wellness products online.
              Clients have shared that their sites look professional, are easy
              to navigate and, in some cases, helped bring in more enquiries.
              That design and structure experience helps us improve existing
              websites too.
            </p>

            <h3 className={h3Class}>Common Redesign Mistakes to Avoid</h3>

            <LabelList items={mistakes} />

            <h3 className={h3Class}>You Own Your Website</h3>

            <p>
              We agree in writing that the redesigned website and its content
              belong to your business. We give you access details and show you
              how to manage it, so you are never locked in.
            </p>

            <h3 className={h3Class}>What Affects the Cost of a Redesign</h3>

            <p>
              We quote after reviewing your site, because every project is
              different. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Share your site address and goals, and we will suggest a practical
              plan for your budget.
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
              . Send us your current website and we will tell you what to
              improve.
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
              currentSlug="/moradabad/website-redesign-services-in-moradabad"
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