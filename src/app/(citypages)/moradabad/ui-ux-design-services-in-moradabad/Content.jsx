import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const matters = [
  { label: "First impressions:", text: "a clean, modern interface signals that your business is professional." },
  { label: "Mobile use:", text: "many visitors browse on phones, so screens must work on small displays and average connections." },
  { label: "Clarity:", text: "clear navigation helps people find products, services and contact details fast." },
  { label: "Action:", text: "well-placed buttons, forms and calls to action make it easy to enquire, book or buy." },
  { label: "Consistency:", text: "a consistent look across your website, app and marketing builds recognition." },
];

const services = [
  { label: "Website UI/UX design:", text: "page layouts and user journeys for business sites, portfolios, e-commerce stores and landing pages." },
  { label: "Mobile app UI/UX design:", text: "screens and flows for Android and iOS apps, designed for thumb-friendly use." },
  { label: "Software and dashboard design:", text: "clear interfaces for admin panels, CRMs, ERPs and internal tools, where staff need to work quickly and make fewer mistakes." },
  { label: "Website and app redesign:", text: "a fresh, more usable version of an existing product." },
  { label: "Wireframes and prototypes:", text: "low-detail layouts and clickable prototypes you can review before development begins." },
  { label: "Design systems and style guides:", text: "a consistent set of colours, fonts and components that keeps future pages and screens uniform." },
  { label: "UX review:", text: "a check of your current website or app to find friction points and suggest improvements." },
];

const signs = [
  "Visitors arrive but few call, book or buy",
  "Your website looks dated next to competitors",
  "The site works poorly on mobile",
  "Customers often ask questions that your website should already answer",
  "Your app or software confuses new users",
  "Your website, social pages and brochures all look different",
  "You plan to launch a new app and want to get the first version right",
];

const process = [
  { label: "Discovery.", text: "We start by understanding your business, your customers and your goals. What should the design help people do? Who are your users? What do competitors do well?" },
  { label: "Research and planning.", text: "We map user needs, key tasks and the structure of your site or app. This stage decides what goes on which page and in what order." },
  { label: "Wireframes.", text: "We create simple layouts that show where content, buttons and forms will sit. Because there is no colour or styling yet, feedback stays focused on usability." },
  { label: "Visual design.", text: "We apply your brand, colours, typography and imagery to create polished screens for desktop, tablet and mobile." },
  { label: "Interactive prototype.", text: "You click through a realistic version of the product before development starts. Changing a design at this stage is faster and cheaper than changing finished code." },
  { label: "Feedback and refinement.", text: "We gather your comments and, where possible, those of real users, then refine the design." },
  { label: "Developer handoff.", text: "We prepare organised design files so developers can build the product accurately, and we stay involved to check that the final result matches the design." },
];

const principles = [
  { label: "Clarity first:", text: "every screen has one main purpose and a clear next step." },
  { label: "Mobile-first thinking:", text: "we design for small screens first, then scale up." },
  { label: "Simple navigation:", text: "menus and labels use words your customers actually use." },
  { label: "Visual hierarchy:", text: "headings, spacing and contrast guide the eye to what matters most." },
  { label: "Accessible design:", text: "readable text sizes, good contrast and tap-friendly buttons help more people use your product comfortably." },
  { label: "Fast-loading layouts:", text: "lighter pages and well-prepared images keep screens quick." },
  { label: "Trust signals:", text: "reviews, contact details, clear policies and professional visuals reassure visitors." },
  { label: "Brand consistency:", text: "the design reflects your identity, not a generic template." },
];

const industries = [
  { label: "Exporters and manufacturers:", text: "product catalogues, enquiry and quotation forms, and credibility sections that help overseas buyers feel confident." },
  { label: "Healthcare:", text: "simple appointment booking, doctor profiles and easy access to contact and location details. Our hospital client noted that their website is clean, professional and makes appointment booking easy." },
  { label: "Education:", text: "portals that help students, parents and faculty find notices, resources and information without effort. One of our education clients described their college website as informative and easy to access." },
  { label: "Retail and e-commerce:", text: "product pages, filters, cart and checkout flows that reduce drop-offs. Clients such as a bakery and a spice store told us their sites are easy for customers to browse and order from." },
  { label: "Interior design, events and lifestyle brands:", text: "visual-first layouts that showcase projects beautifully. Clients in interior and wedding design described their sites as modern, professional and easy to navigate." },
  { label: "Startups:", text: "a focused design for a first version, so you can test your idea with real users before spending on every feature." },
];

const costFactors = [
  "The number of pages or screens",
  "Whether you need web, mobile, software or all three",
  "The depth of research and planning required",
  "Custom illustrations, icons and graphics",
  "Whether you need a full design system",
  "The number of revision rounds and stakeholders involved",
  "Whether development follows the design",
];

const whyUs = [
  { label: "Proven experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Real portfolio:", text: "our work includes platforms for retail, education, interior design, wellness and events, such as The Buyzaar Mart, KDEDU, Vasterior, Alluring Glimpses, PS Decor and HerbsFox." },
  { label: "A Moradabad team:", text: "meet us in person at our Buddhi Vihar office, or work with us remotely." },
  { label: "One team for design, development and marketing:", text: "fewer handoffs and faster progress." },
  { label: "Transparent communication:", text: "you see designs early and often, and your feedback shapes the final product." },
  { label: "Business-minded design:", text: "we ask what you want the design to achieve, not just how it should look." },
];

const mistakes = [
  "Choosing a template without thinking about your users",
  "Cramming too much into the homepage",
  "Hiding the phone number, booking button or contact form",
  "Using tiny text or low-contrast colours",
  "Ignoring mobile screens until the end",
  "Skipping a prototype and finding problems after development",
  "Redesigning without checking what already works",
];

const faqs = [
  { q: "What are UI and UX design services?", a: "UX design plans how a product works for users. UI design shapes how it looks. Together they make websites and apps easy and pleasant to use." },
  { q: "Do you offer UI/UX design in Moradabad?", a: "Yes. Zentrix Infotech provides UI/UX design from our Moradabad office, and we also work with clients remotely." },
  { q: "What can you design?", a: "We design websites, landing pages, e-commerce stores, mobile apps, dashboards and business software interfaces." },
  { q: "Can you redesign my existing website or app?", a: "Yes. We review what exists, find usability problems and create a cleaner, more effective version." },
  { q: "Will I see the design before development?", a: "Yes. You review wireframes and an interactive prototype before any code is written." },
  { q: "Do you design for mobile?", a: "Yes. We design with mobile screens in mind first, then adapt for tablets and desktops." },
  { q: "How much does UI/UX design cost?", a: "Cost depends on the number of screens, platforms and depth of research. Share your requirements for a clear written estimate." },
  { q: "How long does a design project take?", a: "It depends on scope. A landing page takes less time than a full app. We confirm a schedule after scoping." },
  { q: "Can you also build the design?", a: "Yes. Our development team can build the approved design for web, mobile or software." },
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
              UI &amp; UX Design Services in Moradabad
            </h2>

            <p>
              Most visitors decide within seconds whether a website or app feels
              trustworthy and easy to use. If they cannot find what they need,
              they leave. If the screen feels confusing, they doubt the business
              behind it. Good design fixes both problems before they cost you
              customers.
            </p>

            <p>
              Zentrix Infotech provides UI and UX design services in Moradabad
              for websites, mobile apps and business software. We design
              interfaces that look professional, feel simple to use and guide
              visitors towards the action you want, whether that is a call, a
              booking, an order or an enquiry. Our office is at 12/11, Buddhi
              Vihar Phase 2, Moradabad, so you can discuss your project face to
              face.
            </p>

            <h3 className={h3Class}>UI and UX: What Is the Difference?</h3>

            <p>
              People often use the two terms together, but they solve different
              problems.
            </p>

            <p>
              <strong>UX (user experience) design</strong> is about how a
              product works. It covers who your users are, what they want to do,
              which steps they follow and where they get stuck. Good UX makes
              tasks feel natural, such as finding a product, booking an
              appointment or placing an order.
            </p>

            <p>
              <strong>UI (user interface) design</strong> is about how a product
              looks. It covers layout, colours, typography, buttons, icons,
              images and spacing. Good UI makes a product clear, attractive and
              consistent with your brand.
            </p>

            <p>
              You need both. A beautiful screen that is hard to use frustrates
              people. A well-planned flow that looks outdated fails to build
              trust. Our approach connects the two from the first sketch to the
              final screen.
            </p>

            <h3 className={h3Class}>Why Design Matters for Moradabad Businesses</h3>

            <p>
              Moradabad businesses sell to very different audiences. An exporter
              speaks to overseas buyers who judge credibility from the first
              page. A hospital serves patients who want to book quickly, often
              from a phone. A school needs a portal that parents, students and
              teachers can all use. A retail brand wants shoppers to complete an
              order without friction.
            </p>

            <p>In each case, design affects real outcomes:</p>

            <LabelList items={matters} />

            <h3 className={h3Class}>Our UI &amp; UX Design Services</h3>

            <p>
              Zentrix Infotech offers UI/UX design as part of a wider set of
              web, software, mobile app and digital marketing services, so your
              designs are built with development in mind.
            </p>

            <LabelList items={services} />

            <h3 className={h3Class}>Signs You Need UI/UX Design Help</h3>

            <PlainList items={signs} />

            <p>
              If several of these sound familiar, a design review is a sensible
              first step.
            </p>

            <h3 className={h3Class}>How We Design: Our Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>Design Principles We Follow</h3>

            <LabelList items={principles} />

            <h3 className={h3Class}>UI/UX Design for Different Industries</h3>

            <LabelList items={industries} />

            <h3 className={h3Class}>Design That Supports Development and Marketing</h3>

            <p>
              A design is only useful when it is built well and found by the
              right people. Because Zentrix Infotech also offers web
              development, mobile app development, software development, cloud
              solutions and digital marketing, your design can be planned with
              all of these in mind. Developers can build exactly what was
              designed. Pages can be structured for search visibility. Landing
              pages can be created for campaigns. This joined-up approach saves
              time and avoids the gaps that appear when design, development and
              marketing are handled separately.
            </p>

            <h3 className={h3Class}>What Affects the Cost of UI/UX Design</h3>

            <p>
              Every project is different, so we prefer to quote after
              understanding your needs. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              A clear brief and a phased plan help you start with the most
              important screens and expand over time.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Design Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your UI/UX Project in Moradabad</h3>

            <p>
              Tell us about your website, app or software and what you want it
              to achieve. We will review your needs and suggest a clear plan for
              the first stage.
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
              currentSlug="/moradabad/ui-ux-design-services-in-moradabad"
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