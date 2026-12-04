import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const layers = [
  "A clear plan about what the site must achieve",
  "A design that is easy to understand on a phone",
  "Development that makes pages fast and stable",
  "Hosting and cloud setup that keep the site available",
  "Security measures that protect your data and your visitors",
  "Search optimization that helps customers find you",
  "Ongoing maintenance, updates and support",
];

const services = [
  {
    title: "1. Website Planning and Consultation",
    text: "Every good website starts with questions. Who are your customers? What do they search for? What should a visitor do on the site: call, fill a form, order, book or download? We discuss your goals, review your current website if you have one, and agree on the pages, features and priorities before any design begins. This stage saves time and money because it prevents building the wrong thing.",
  },
  {
    title: "2. UI/UX Design",
    text: "Design decides whether visitors stay or leave. Our UI/UX design focuses on clear navigation, readable content, strong calls to action and layouts that work on mobile screens first, since most local searches happen on phones. Client feedback on our homepage reflects this approach: Alluring Glimpses mentions that the site matches their style and is easy for clients to navigate.",
  },
  {
    title: "3. Website Development",
    text: "We build business websites, portals, e-commerce stores and web applications. The focus is on speed, stability and ease of management, so your team can update content without needing a developer for every small change. Our portfolio shows the range: The Buyzaar Mart as a retail and franchise platform, HerbsFox as an organic herbs and spices marketplace, PS Decor as a wedding and event platform, Vasterior as an interior design studio site, and Kamla Devi Group of Institutions as an education website.",
  },
  {
    title: "4. E-commerce Websites",
    text: "If you sell products online, the website must handle catalogues, carts, orders and delivery workflows smoothly. We build online stores that are easy for customers to browse and simple for you to manage. Southern Palate, for example, shared that their spice e-commerce site is easy for customers to browse and order from.",
  },
  {
    title: "5. Hosting, Cloud and Deployment",
    text: "A beautiful website is useless if it is frequently down. Our cloud solutions cover deployment, migration and scalable infrastructure, so your site stays available during busy periods such as festival sales or admission season. If your website currently sits on an unreliable server, we can discuss moving it to a more dependable setup.",
  },
  {
    title: "6. Website Security",
    text: "Business websites collect enquiry details, orders and sometimes personal data. Basic security practices include keeping software updated, protecting forms from spam and misuse, securing logins, using encrypted connections and maintaining backups. We build these into the project and the maintenance plan rather than treating them as optional extras.",
  },
  {
    title: "7. Website SEO and Digital Marketing",
    text: "A website that nobody finds does not help your business. We set up on-page SEO, site structure, speed improvements and local search basics, and we can support this with social media and paid campaigns. Clients such as Jigyasa Hospital and Ahlawat Pharmacy mention steady growth in enquiries and discovery through search and social media after working with us.",
  },
  {
    title: "8. Maintenance and Support",
    text: "Websites need regular care: content updates, plugin or software updates, speed checks, backups, bug fixes and small improvements. We offer support so your site does not slowly decay after launch. Ask us what maintenance options suit your business size.",
  },
];

const signs = [
  "Your website takes long to open, especially on mobile data",
  "It looks outdated or does not display properly on phones",
  "You get very few enquiries through the site",
  "Your site does not appear when you search for your own business name or service",
  "Forms or contact buttons sometimes fail",
  "You cannot update content without calling a developer each time",
  "Your hosting has frequent downtime",
  "You have received security warnings, or suspect your site was hacked",
  "Your old developer is unreachable and nobody has the login details",
];

const steps = [
  { label: "Step 1: Discovery.", text: "We understand your business, audience and goals." },
  { label: "Step 2: Scope.", text: "We agree on pages, features, timeline and commercial terms in writing." },
  { label: "Step 3: Design.", text: "You see the layout and flow before development starts, and your feedback shapes the final look." },
  { label: "Step 4: Development.", text: "We build the website, connect forms and features, and test on different screens." },
  { label: "Step 5: Content and SEO setup.", text: "We prepare page structure, titles, descriptions and speed optimization so the site is ready to be found." },
  { label: "Step 6: Launch.", text: "We deploy the website, check everything works, and brief your team on managing it." },
  { label: "Step 7: Support and growth.", text: "We stay available for maintenance, improvements and marketing support." },
];

const convertItems = [
  { label: "A clear headline", text: "that tells visitors what you do and where" },
  { label: "Visible contact options", text: "such as call and WhatsApp buttons on every page" },
  { label: "Trust signals", text: "like client logos, testimonials, certifications and real project examples" },
  { label: "Fast loading pages,", text: "because people leave slow sites quickly" },
  { label: "Simple forms", text: "that ask only for essential details" },
  { label: "Mobile-friendly layouts", text: "that are comfortable to read and tap" },
  { label: "Helpful content", text: "that answers the questions customers actually ask" },
];

const whyItems = [
  { label: "A local team you can reach.", text: "Our office is at 12/11, Buddhi Vihar Phase 2, Moradabad. You can call, message or visit by appointment." },
  { label: "Experience across industries.", text: "Our homepage shows 250+ projects and 270+ clients, with a 4.7/5 rating, across education, healthcare, retail, interiors, events and more." },
  { label: "One partner for the full lifecycle.", text: "Design, development, cloud, security, SEO and support are planned together, so they fit." },
  { label: "Plain-language communication.", text: "We explain options without jargon and put the scope in writing." },
  { label: "A long-term view.", text: "We aim for websites that keep working for your business long after launch, not just on launch day." },
];

const questions = [
  "What exactly is included in the scope, and what costs extra?",
  "Who owns the website, content and domain once the project is complete?",
  "How will the site perform on mobile phones?",
  "What security and backup measures are included?",
  "What support is available after launch, and how do I reach it?",
  "Can I see similar projects and speak to a past client?",
];

const faqs = [
  { q: "What are IT services for a website?", a: "They cover planning, design, development, hosting, security, SEO and ongoing maintenance that keep a website working and growing." },
  { q: "Does Zentrix Infotech build websites in Moradabad?", a: "Yes. We build business websites, e-commerce stores and web applications from our Buddhi Vihar office." },
  { q: "Can you redesign my existing website?", a: "Yes. We review your current site and recommend whether to improve it or rebuild it." },
  { q: "Will my website work on mobile phones?", a: "Yes. We design and test for mobile screens first, since most visitors browse on phones." },
  { q: "Do you provide hosting and cloud setup?", a: "Yes. Our cloud solutions cover deployment, migration and scalable hosting." },
  { q: "How do you keep a website secure?", a: "We use updates, protected forms, secure logins, encrypted connections and backups as part of the project and maintenance." },
  { q: "Can you help my website appear on Google?", a: "Yes. We set up on-page SEO and speed, and can support it with local SEO and marketing. Rankings cannot be guaranteed." },
  { q: "Do you offer support after launch?", a: "Yes. Ask us about maintenance options that suit your website." },
  { q: "How long does a website project take?", a: "It depends on size and features. We share a timeline in the written proposal." },
  { q: "How do I get started?", a: "Call +91 72488 00839, WhatsApp +91 63970 36898, or email info@zentrixinfotech.com with your requirements." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              IT Services for Your Website in Moradabad: Build, Run and Grow
              with Zentrix Infotech
            </h1>

            <p>
              For most businesses in Moradabad, the website is no longer a side
              project. It is the shop window, the brochure, the enquiry desk
              and, for many, the sales counter. Exporters use it to reach
              overseas buyers. Clinics use it to take appointments. Schools use
              it to inform parents. Retailers use it to take orders. When the
              website works well, the whole business feels more credible. When
              it is slow, outdated or broken, customers quietly move on.
            </p>

            <p>
              A website is also not a one-time purchase. It needs planning,
              design, development, hosting, security, search visibility and
              regular care. That whole lifecycle is what we mean by IT services
              for a website, and it is what Zentrix Infotech provides from our
              office in Buddhi Vihar, Moradabad.
            </p>

            <h3 className={h3Class}>
              What &quot;IT Services for a Website&quot; Really Covers
            </h3>

            <p>
              Many business owners think of a website as a design. In practice,
              a reliable website depends on several technical layers working
              together:
            </p>

            <ul className={ulClass}>
              {layers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              If any layer is missing, problems appear later: a site that loads
              slowly, forms that stop sending enquiries, pages that never show
              up on Google, or a security issue nobody notices. Handling these
              layers under one roof, with one team that understands the full
              picture, avoids the finger-pointing that happens when design,
              hosting and marketing are split across different vendors.
            </p>

            <h3 className={h3Class}>Our Website IT Services in Moradabad</h3>

            {services.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>
              Signs Your Moradabad Business Needs Website IT Support
            </h3>

            <p>Consider reaching out if you notice any of these:</p>

            <ul className={ulClass}>
              {signs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>Any one of these is reason enough for a quick review.</p>

            <h3 className={h3Class}>Website Needs by Business Type in Moradabad</h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses:</strong> A
                professional catalogue, clear product categories, enquiry or
                quotation forms, and content that builds trust with overseas
                buyers. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                covers this in detail for those who want to read more.
              </li>
              <li>
                <strong>Manufacturers and traders:</strong> A credible company
                profile, product information, certifications and an easy way
                for dealers and buyers to contact you.
              </li>
              <li>
                <strong>Hospitals, clinics and pharmacies:</strong> Simple
                appointment or enquiry options, clear service pages, local
                search visibility and a clean, trustworthy look. Dr. C.P. Singh
                of Jigyasa Hospital describes the site as clean and
                professional, with easy appointment booking.
              </li>
              <li>
                <strong>Schools and colleges:</strong> Information-rich pages
                for admissions, courses, notices and resources that students,
                parents and faculty can access easily.
              </li>
              <li>
                <strong>Retail and local services:</strong> Online ordering,
                location details, offers and fast mobile pages for people
                searching nearby.
              </li>
              <li>
                <strong>Startups and professionals:</strong> A fast, credible
                first website that can grow as the business grows, without
                forcing a complete rebuild later.
              </li>
            </ul>

            <h3 className={h3Class}>How Our Website Project Works</h3>

            <ul className={ulClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Throughout the project, you get one point of contact and clear
              updates, so you always know where things stand.
            </p>

            <h3 className={h3Class}>
              What Makes a Website Convert Visitors into Customers
            </h3>

            <p>
              Traffic alone does not grow a business. These elements help turn
              visitors into enquiries:
            </p>

            <ul className={ulClass}>
              {convertItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              We apply these principles in every project, and we are happy to
              review your existing site against them.
            </p>

            <h3 className={h3Class}>
              Why Choose Zentrix Infotech for Website IT Services
            </h3>

            <ul className={ulClass}>
              {whyItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Questions to Ask Any Website IT Provider</h3>

            <p>Whether you choose us or someone else, ask these before signing:</p>

            <ul className={ulClass}>
              {questions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Clear answers to these questions tell you a lot about how a
              provider works.
            </p>

            <h3 className={h3Class}>Start Your Website Project in Moradabad</h3>

            <p>
              If you need a new website, a redesign or reliable support for the
              one you already have, Zentrix Infotech is ready to help. Call{" "}
              <a href="tel:+917248800839" className={linkClass}>
                +91 72488 00839
              </a>
              , WhatsApp{" "}
              <a
                href="https://wa.me/916397036898"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                +91 63970 36898
              </a>
              , email{" "}
              <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                info@zentrixinfotech.com
              </a>
              , or visit our{" "}
              <Link href="/contact-us" className={linkClass}>
                contact page
              </Link>
              . Tell us your goals, and we will recommend a practical next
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
              currentSlug="/it-services-for-website-moradabad"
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