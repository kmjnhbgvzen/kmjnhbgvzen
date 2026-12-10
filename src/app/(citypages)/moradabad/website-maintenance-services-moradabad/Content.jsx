import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "mb-2 mt-4 font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const whyMatters = [
  { label: "Security.", text: "Websites are common targets for attacks. Outdated software and weak passwords make them easier to break into. Regular updates and checks reduce risk." },
  { label: "Speed.", text: "Pages slow down as images, plugins and content pile up. Slow sites frustrate visitors and can hurt search visibility." },
  { label: "Reliability.", text: "Forms, payment steps, links and buttons can stop working without anyone noticing. Regular testing catches these problems early." },
  { label: "Accuracy.", text: "Old prices, timings, phone numbers and offers damage trust. Fresh information shows that your business is active." },
  { label: "Search visibility.", text: "Search engines prefer websites that are fast, secure, mobile-friendly and kept up to date." },
  { label: "Lower cost over time.", text: "Fixing small problems early is usually cheaper than repairing a damaged or broken site later." },
  { label: "Peace of mind.", text: "You know that someone is looking after your website." },
];

const signs = [
  "The site loads slowly, especially on mobile.",
  "Some pages show errors or broken links.",
  "The contact or enquiry form does not send messages.",
  "Your browser shows a security warning.",
  "The design looks broken on some phones or browsers.",
  "Prices, services or timings on the site are out of date.",
  "You do not know when the last backup was taken.",
  "You cannot remember who has access to the admin login.",
  "The site went down and you did not know until a customer told you.",
  "Your domain or hosting renewal date is unclear.",
  "Nobody has updated the site in months.",
];

const services = [
  { label: "Software and component updates.", text: "Keeping the website platform, themes, plugins and libraries up to date, with testing so updates do not break your site." },
  { label: "Security checks.", text: "Regular reviews for risks, safer login practices and cleaning up access that is no longer needed." },
  { label: "Backups.", text: "Regular copies of your website so it can be restored if something goes wrong." },
  { label: "Speed and performance checks.", text: "Reviewing images, pages and scripts that slow the site, and improving them." },
  { label: "Content updates.", text: "Changing text, images, prices, offers, team members, products and announcements." },
  { label: "Bug fixes.", text: "Repairing problems such as broken layouts, forms, links and display issues." },
  { label: "Form and checkout testing.", text: "Making sure enquiry forms, WhatsApp buttons, booking forms and payment steps work properly." },
  { label: "Domain and hosting support.", text: "Helping you track renewals and manage settings so the site does not go offline by mistake." },
  { label: "SEO health checks.", text: "Reviewing titles, descriptions, broken pages and basic search setup." },
  { label: "Small feature additions.", text: "New pages, sections, buttons or tools as your business needs change." },
  { label: "Ecommerce store care.", text: "Product updates, stock and price changes, order flow checks and seasonal campaign pages." },
  { label: "Reports and recommendations.", text: "A simple summary of what was done and what we suggest next." },
];

const checklist = [
  {
    title: "Every week",
    items: [
      "Check that the site is up and loading",
      "Review form submissions and enquiry flow",
      "Make urgent content changes",
    ],
  },
  {
    title: "Every month",
    items: [
      "Apply and test software updates",
      "Take and verify backups",
      "Check speed on mobile and desktop",
      "Look for broken links and error pages",
      "Review security settings and user access",
    ],
  },
  {
    title: "Every quarter",
    items: [
      "Review content for accuracy and freshness",
      "Test the main user journeys, such as enquiry, booking and checkout",
      "Review SEO basics and top pages",
      "Suggest small improvements",
    ],
  },
  {
    title: "Every year",
    items: [
      "Plan domain and hosting renewals",
      "Review the overall design and structure",
      "Decide whether a refresh or redesign is due",
      "Review passwords, access and policies",
    ],
  },
];

const siteTypes = [
  { label: "Business websites.", text: "Keeping services, contact details, testimonials and photos current." },
  { label: "Ecommerce stores.", text: "Updating products, prices, stock and offers, and checking the order and payment process." },
  { label: "Hospital and clinic websites.", text: "Updating doctor lists, timings, services and announcements, and keeping patient forms safe." },
  { label: "School and institute websites.", text: "Posting admission notices, results, events and course updates." },
  { label: "Real estate websites.", text: "Updating project details, availability, photos and offers." },
  { label: "Restaurant and food websites.", text: "Changing menus, prices, festival offers and timings." },
  { label: "Exporter and manufacturer websites.", text: "Updating catalogues, product specifications and enquiry forms." },
  { label: "Startup and web application sites.", text: "Fixing bugs, improving features and supporting growth." },
];

const comparison = [
  {
    title: "Doing it yourself",
    items: [
      "You control every change",
      "It takes time and technical know-how",
      "Updates can break things if done carelessly",
    ],
  },
  {
    title: "Having a staff member handle it",
    items: [
      "Quick small changes",
      "Depends on one person's skills and availability",
      "Security and speed work may be missed",
    ],
  },
  {
    title: "Using an agency",
    items: [
      "A team with development, design and testing skills",
      "Planned checks and backups",
      "Faster fixes when problems appear",
      "Costs are predictable and agreed in advance",
    ],
  },
];

const process = [
  { label: "Website review.", text: "We look at your site, its setup, access, hosting, backups and current problems." },
  { label: "Recommendation.", text: "We suggest a maintenance approach that fits your site and budget." },
  { label: "Agreement.", text: "We confirm what is included, how requests are sent and how quickly we plan to respond." },
  { label: "Setup.", text: "We organise backups, access and a regular checking routine." },
  { label: "Ongoing care.", text: "We perform updates and checks, and handle your change requests." },
  { label: "Reporting.", text: "We share a short summary of work done and any recommendations." },
];

const needs = [
  "Website address and admin access, shared securely",
  "Details of your hosting and domain, if you manage them yourself",
  "A list of known problems or changes you want",
  "A contact person who can approve changes",
  "Any service or business updates we should know about",
];

const mistakes = [
  { label: "Ignoring updates.", text: "Skipping updates leaves security gaps." },
  { label: "No backups.", text: "Without a backup, a hacked or broken site can be very hard to recover." },
  { label: "Sharing one password with everyone.", text: "Use separate logins and remove access when people leave." },
  { label: "Forgetting renewals.", text: "An expired domain or hosting plan can take your site offline." },
  { label: "Leaving content to age.", text: "Old offers and prices make a business look inactive." },
  { label: "Testing only on a computer.", text: "Check the site on phones, too." },
  { label: "Fixing without testing.", text: "Every change should be tested before and after." },
];

const costFactors = [
  "Size and complexity of the website",
  "Whether it is a simple business site, an ecommerce store or a web application",
  "Number of content changes you expect",
  "Frequency of updates, checks and reports",
  "Security and backup needs",
  "Extra features or improvements you want",
];

const whyUs = [
  { label: "Local office.", text: "Meet us at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
  { label: "Experience.", text: "250+ projects, 270+ clients and a 4.7 out of 5 rating." },
  { label: "One team.", text: "Development, design, UI/UX and digital marketing together." },
  { label: "Plain communication.", text: "Clear explanations and written agreements." },
  { label: "Support you can reach.", text: "Call, WhatsApp or email when you need a change or help." },
];

const faqs = [
  { q: "What is website maintenance?", a: "It is regular care for your website, including updates, security checks, backups, speed checks and content changes." },
  { q: "Why do I need maintenance?", a: "It keeps your site secure, fast, accurate and working, and prevents small issues from becoming costly problems." },
  { q: "Can you maintain a website you did not build?", a: "Yes. We review it first and then recommend a plan." },
  { q: "How often should a website be updated?", a: "Check weekly and update monthly. Review content and structure every quarter." },
  { q: "Do you take backups?", a: "Yes. We set up regular backups so your site can be restored if needed." },
  { q: "Can you update my text, images and prices?", a: "Yes. Send your changes by phone, WhatsApp or email, and we will make them." },
  { q: "Can you maintain an ecommerce store?", a: "Yes. We handle product updates, offers, order flow checks and fixes." },
  { q: "What if my site goes down?", a: "Contact us immediately. We will investigate and work to restore it." },
  { q: "Can you also improve my website speed and SEO?", a: "Yes. We review speed and SEO basics, and recommend improvements." },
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

const GroupedLists = ({ groups }) => (
  <div>
    {groups.map((group) => (
      <div key={group.title}>
        <h4 className={h4Class}>{group.title}</h4>
        <PlainList items={group.items} />
      </div>
    ))}
  </div>
);

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Website Maintenance Services in Moradabad
            </h2>

            <p>
              Launching a website is like opening a shop. The opening day is
              exciting, but a shop that is never cleaned, restocked or repaired
              soon loses customers. A website works the same way. Over time,
              software becomes outdated, links break, pages slow down,
              information goes stale and security risks grow. Many owners notice
              only when a customer complains, the site goes down or an enquiry
              form stops working.
            </p>

            <p>
              Zentrix Infotech is a web development company in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. Our website maintenance services keep your
              site secure, fast, accurate and ready to bring in customers, so
              you can focus on running your business.
            </p>

            <h3 className={h3Class}>Why Website Maintenance Matters</h3>

            <LabelList items={whyMatters} />

            <h3 className={h3Class}>Signs Your Website Needs Maintenance</h3>

            <p>Check whether any of these sound familiar:</p>

            <PlainList items={signs} />

            <p>
              If you see two or three of these signs, a maintenance plan will
              pay for itself.
            </p>

            <h3 className={h3Class}>Our Website Maintenance Services</h3>

            <LabelList items={services} />

            <h3 className={h3Class}>A Simple Maintenance Checklist</h3>

            <p>
              This is a practical guide to what regular care can include. We
              tailor it to your site and plan.
            </p>

            <GroupedLists groups={checklist} />

            <h3 className={h3Class}>
              Maintenance for Different Types of Websites
            </h3>

            <LabelList items={siteTypes} />

            <h3 className={h3Class}>Maintenance, Redesign or Rebuild?</h3>

            <p>
              Maintenance keeps a healthy website running well. It cannot fix a
              site that is fundamentally outdated. We will tell you honestly
              when your site needs more than care. If the design is old, the
              structure is confusing or the technology cannot support what you
              need, a redesign or rebuild may serve you better. We recommend the
              option that fits your goals and budget, not the largest project.
            </p>

            <h3 className={h3Class}>In-House or Agency Maintenance?</h3>

            <GroupedLists groups={comparison} />

            <p>
              For many small and growing businesses, an agency such as Zentrix
              provides the best balance of cost, skill and reliability.
            </p>

            <h3 className={h3Class}>How Our Maintenance Support Works</h3>

            <LabelList items={process} ordered />

            <p>
              You can send change requests by phone, WhatsApp or email, and we
              keep a record so nothing gets lost.
            </p>

            <h3 className={h3Class}>What We Need From You</h3>

            <PlainList items={needs} />

            <p>
              If you do not have access details, we can help you recover or
              organise them.
            </p>

            <h3 className={h3Class}>Common Website Maintenance Mistakes</h3>

            <LabelList items={mistakes} />

            <h3 className={h3Class}>Websites We Know</h3>

            <p>
              Our portfolio includes The Buyzaar Mart, a retail franchise
              platform with a multi-category online store and delivery
              management. PS Decor presents wedding and event design. Vasterior
              and Alluring Glimpses showcase interior design studios. KDEDU
              serves an education group, and HerbsFox sells herbs, spices and
              wellness products online. Clients such as Jigyasa Hospital,
              Morning Bites and Kairvi Fort Resort have shared that their
              websites are professional, easy to use and effective. Maintaining
              a website well means keeping that quality alive after launch.
            </p>

            <h3 className={h3Class}>What Affects the Cost</h3>

            <p>
              We quote after reviewing your website, because every site is
              different. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Tell us what your website does and how often it changes, and we
              will recommend a practical plan.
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
              . Send us your website address and we will review it and suggest
              the right care plan.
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
              currentSlug="/moradabad/website-maintenance-services-moradabad"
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