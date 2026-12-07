import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const landscape = [
  { label: "Exporters and manufacturers.", text: "Overseas buyers often judge a supplier by its website before any conversation. They look for clear product catalogues, specifications, certifications and an easy way to request a quote." },
  { label: "Healthcare providers.", text: "Patients search for doctors, treatments and timings, often on a phone and sometimes urgently. Clear information and simple appointment booking matter most." },
  { label: "Schools and colleges.", text: "Parents and students look for admissions details, courses, facilities and contact information." },
  { label: "Retailers and local brands.", text: "Customers expect to browse products, see prices and order without friction." },
  { label: "Real estate, interiors and events.", text: "These are visual businesses. The website must present projects beautifully and build confidence." },
  { label: "Service businesses and professionals.", text: "Visitors want to know what you do, see proof and contact you quickly." },
];

const behavior = [
  { label: "They are on their phones.", text: "For most local searches, mobile is the main device. A site that is slow or awkward on a phone loses visitors immediately." },
  { label: "They prefer quick contact.", text: "Many people would rather tap a call button or send a WhatsApp message than fill out a long form. Your site should offer all three options." },
  { label: "They mix languages.", text: "Customers may search in English, Hindi or a mix of both. Your content should speak the way your customers talk, using clear, simple language." },
  { label: "They look for proof.", text: "Real photos, genuine testimonials, visible address and clear contact details build trust, especially for new customers." },
  { label: "They compare quickly.", text: "Visitors often open several sites in a few minutes. Yours must make its value clear almost at once." },
];

const coreServices = [
  { label: "Business websites.", text: "Fast, professional sites that present your services and make contact easy." },
  { label: "E-commerce stores.", text: "Online shops with catalogues, secure checkout and order management." },
  { label: "Web applications.", text: "Booking systems, portals, dashboards and internal tools." },
  { label: "UI/UX design.", text: "Interfaces that guide visitors toward action." },
  { label: "Redesigns and upgrades.", text: "New life for outdated or slow sites." },
  { label: "Maintenance and support.", text: "Updates, backups and security care." },
];

const includes = [
  "Mobile-first layout tested on different devices",
  "Fast loading through optimized images and code",
  "SEO-friendly structure with clean headings, titles and URLs",
  "Easy contact paths including call, WhatsApp and enquiry forms",
  "Security basics including HTTPS and safe forms",
  "Analytics readiness so you can see what works",
  "Room to grow, so new pages and features can be added later",
];

const workSteps = [
  { label: "Discovery.", text: "We learn your business, customers and goals." },
  { label: "Scope.", text: "We agree on pages, features, timeline and support in writing." },
  { label: "Design.", text: "You review and approve layouts before development." },
  { label: "Development.", text: "We build and connect features in stages." },
  { label: "Testing.", text: "We check devices, browsers, speed, forms and security." },
  { label: "Launch.", text: "We go live carefully and verify everything." },
  { label: "Support.", text: "We stay available for updates and improvements." },
];

const plan = [
  { label: "Months 1 to 2: Launch the essentials.", text: "Go live with the key pages, contact options and mobile-friendly design." },
  { label: "Months 3 to 4: Build visibility.", text: "Set up your Google Business Profile, share the site across your channels and collect genuine reviews." },
  { label: "Months 5 to 6: Improve what works.", text: "Review which pages visitors use, then strengthen them." },
  { label: "Months 7 to 9: Add content.", text: "Publish helpful articles, case studies or product guides that answer customer questions." },
  { label: "Months 10 to 12: Expand.", text: "Add features such as booking, a store or language versions, based on real demand." },
];

const faqs = [
  { q: "What does web development in Moradabad include?", a: "It covers planning, design, building, testing, launching and maintaining websites, stores and web applications." },
  { q: "Why is mobile-first design important locally?", a: "Most local visitors browse on phones, so a site must be fast, readable and easy to tap." },
  { q: "Can my website support Hindi and English?", a: "Yes. We can structure content in both languages, from key pages to a full bilingual site." },
  { q: "Can you build an export website?", a: "Yes. We build catalogues, enquiry forms and trust pages that help international buyers find and evaluate you." },
  { q: "Do you build e-commerce stores?", a: "Yes. We build online stores with catalogues, secure checkout and order management." },
  { q: "Will my site help with local search?", a: "A well-built site supports local search through clear structure, speed and accurate details. Rankings cannot be guaranteed." },
  { q: "How long does a website project take?", a: "Simple sites often take a few weeks. Stores and custom applications take longer. We confirm timelines in writing." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates, backups and security checks." },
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

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Web Development in Moradabad: What Local Businesses Need in 2026
            </h1>

            <p>
              Moradabad is a city of makers, traders, exporters, healthcare
              providers, educators and growing retailers. Many of these
              businesses have strong reputations offline, but customers now
              check online first, whether they are in the next locality or in
              another country. A website that works well turns that first look
              into a call, an order or an enquiry.
            </p>

            <p>
              This guide covers web development in Moradabad from a local angle:
              how customers here actually search and browse, what kinds of
              websites suit the city&apos;s main business types and which trends
              deserve your attention this year. It also explains how Zentrix
              Infotech approaches projects so that your site is built for real
              behavior, not just good looks.
            </p>

            <h3 className={h3Class}>
              The Moradabad Business Landscape and Its Website Needs
            </h3>

            <p>Different sectors need different things from a website.</p>

            <LabelList items={landscape} />

            <p>
              A good development partner begins with your sector and customer,
              not with a template.
            </p>

            <h3 className={h3Class}>
              How Customers in Moradabad Actually Use Websites
            </h3>

            <p>Understanding visitor behavior shapes every design decision.</p>

            <LabelList items={behavior} />

            <h3 className={h3Class}>
              Core Web Development Services for Local Businesses
            </h3>

            <LabelList items={coreServices} />

            <h3 className={h3Class}>
              Trend 1: Mobile-First Is No Longer Optional
            </h3>

            <p>
              Designing for phones first means more than shrinking a desktop
              page. It means large, tappable buttons, readable text, short forms
              and fast loading on ordinary mobile connections. We design and
              test every site on small screens before checking larger ones.
            </p>

            <h3 className={h3Class}>
              Trend 2: Multilingual and Preferred-Language Experiences
            </h3>

            <p>
              India&apos;s growing base of online shoppers often prefers to
              browse in their own language. Our blog explores{" "}
              <Link
                href="/blog/ai-multilingual-personalized-shopping-india"
                className={linkClass}
              >
                how AI is making multilingual and personalized shopping
                experiences easier
              </Link>{" "}
              for India&apos;s next wave of internet users. For Moradabad
              businesses, this can start simply: clear bilingual headings, Hindi
              content for key pages and search terms that match how people
              really speak. Larger stores can go further as their audience
              grows.
            </p>

            <h3 className={h3Class}>Trend 3: Voice Search Readiness</h3>

            <p>
              More people now ask their phones questions out loud. Websites that
              answer common questions clearly, with short, direct answers and
              well-structured pages, are better prepared for voice and
              conversational search. Our blog covers{" "}
              <Link
                href="/blog/voice-search-optimization"
                className={linkClass}
              >
                voice search optimization
              </Link>{" "}
              in more detail, and it is a good next read if your customers
              search for services near them.
            </p>

            <h3 className={h3Class}>Trend 4: Export-Ready Websites</h3>

            <p>
              For Moradabad&apos;s exporters, the website works as a global
              showroom. Detailed catalogues, high-quality images, clear
              specifications, trust pages and request-for-quote forms help
              foreign buyers find and evaluate you. We have written a{" "}
              <Link
                href="/blog/export-website-development-for-exporters"
                className={linkClass}
              >
                guide on export website development
              </Link>{" "}
              for Indian exporters, and it is worth reading if international
              buyers are part of your plan.
            </p>

            <h3 className={h3Class}>
              Trend 5: Speed, Security and Reliability
            </h3>

            <p>
              Visitors leave slow sites, and search engines notice. Optimized
              images, clean code and reliable hosting keep pages quick. Security
              basics such as HTTPS, protected forms and regular updates protect
              both you and your customers. These are core parts of development,
              not luxuries.
            </p>

            <h3 className={h3Class}>
              Trend 6: Websites That Work With Local Search
            </h3>

            <p>
              A website and a Google Business Profile work best together.
              Consistent business details, clear service pages, location
              information and genuine reviews help local customers find you.
              Building the website with local search in mind from the start
              saves effort later.
            </p>

            <h3 className={h3Class}>What Every Website We Build Includes</h3>

            <ul className={ulClass}>
              {includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Our Development Process</h3>

            <LabelList items={workSteps} ordered />

            <h3 className={h3Class}>
              A Simple 12-Month Plan for a Moradabad Business Website
            </h3>

            <LabelList items={plan} />

            <p>
              This phased approach keeps budgets sensible and lets real customer
              behavior guide each step.
            </p>

            <h3 className={h3Class}>Proof You Can Check</h3>

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects completed for over 270 clients. Our portfolio includes
              The Buyzaar Mart, PS Decor, Vasterior, Alluring Glimpses, Kamla
              Devi Group of Institutions and HerbsFox.
            </p>

            <p>
              Clients describe their experience in their own words. Vasterior
              called its site modern and professional. Jigyasa Hospital said its
              website is clean and makes appointment booking easy. Morning Bites
              said its bakery website is inviting and makes online ordering
              simple. Southern Palate said its spice e-commerce site is easy to
              browse and order from.
            </p>

            <p>
              Our office is at 12/11, Buddhi Vihar Phase 2, Moradabad, and we
              are happy to meet in person.
            </p>

            <h3 className={h3Class}>Start Your Web Development Project</h3>

            <p>
              Tell us about your business and your goals, and we will suggest a
              practical plan, a written scope and a realistic timeline.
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
              currentSlug="/moradabad/web-development-in-moradabad-local-businesses"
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