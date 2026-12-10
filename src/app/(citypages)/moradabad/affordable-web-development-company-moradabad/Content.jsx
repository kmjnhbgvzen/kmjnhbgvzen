import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const meaningItems = [
  { label: "Clear scope.", text: "You know what is included before work starts." },
  { label: "Right-sized solution.", text: "You pay for what your business needs now, with room to grow later." },
  { label: "Long-term value.", text: "The site is easy to update, loads fast and keeps working for years." },
];

const services = [
  { label: "Business websites:", text: "company profile, service and portfolio websites that build trust quickly." },
  { label: "Custom website development:", text: "designed around your goals, not forced into a ready-made template." },
  { label: "Ecommerce websites:", text: "product catalogues, carts, online ordering and payment support." },
  { label: "Web applications:", text: "booking systems, dashboards, portals and internal tools." },
  { label: "Landing pages:", text: "focused pages for ads, launches, offers and lead capture." },
  { label: "Website redesign:", text: "a fresh look, faster speed and better mobile experience for an old site." },
  { label: "Maintenance and support:", text: "updates, fixes and improvements after launch." },
];

const whyItems = [
  { label: "A local team you can meet.", text: "Our office is at 12/11, Buddhi Vihar Phase 2, Moradabad. You can walk in, discuss your idea face to face and review progress without long email chains." },
  { label: "Proven experience.", text: "Our portfolio includes e-commerce and retail platforms, interior design studios, an education group, a wedding and event brand, and a natural products marketplace. Clients like Vasterior, Alluring Glimpses, PS Decor, Morning Bites, HerbsFox, Kairvi Fort Resort and Jigyasa Hospital have shared feedback about their websites. They describe sites that look modern, are easy to use and, in some cases, help bring in more client enquiries." },
  { label: "One team for build and growth.", text: "A website is only the start. Because we also handle SEO and digital marketing, your site is built with search visibility and lead capture in mind from day one." },
  { label: "Honest communication.", text: "We explain choices in plain language. You always know what is being built, why, and what it will cost before we begin." },
];

const steps = [
  { label: "Discovery call.", text: "We learn about your business, customers, competitors and goals." },
  { label: "Scope and quote.", text: "We list pages, features and timelines, and give you a clear quotation." },
  { label: "Structure and content plan.", text: "We map the pages and decide what each page must achieve." },
  { label: "Design.", text: "You review layouts for desktop and mobile and share feedback." },
  { label: "Development.", text: "We build the site for speed, security and easy management." },
  { label: "Testing.", text: "We check forms, links, loading speed and different phones and browsers." },
  { label: "Launch and support.", text: "We take the site live, train your team and stay available for help." },
];

const lowCost = [
  { label: "Start with what matters.", text: "A lean first version with the key pages and features can launch sooner. More features can follow as the business grows." },
  { label: "Reuse proven building blocks.", text: "Tested components for forms, galleries and layouts save time without making your site look generic." },
  { label: "Plan before building.", text: "Clear requirements prevent costly rework in the middle of the project." },
  { label: "Mobile-first design.", text: "One well-built responsive site works on every screen, so you do not pay for separate versions." },
  { label: "Easy content updates.", text: "You can change text, images and offers without calling a developer for every small edit." },
];

const businessTypes = [
  { label: "Exporters and manufacturers.", text: "Product catalogues, enquiry and quote request forms and trust pages help overseas and domestic buyers find you and contact you." },
  { label: "Clinics and hospitals.", text: "Clear service pages, doctor profiles and easy appointment options help patients decide quickly." },
  { label: "Schools and institutes.", text: "Admission information, course details and notices in one place keep parents and students informed." },
  { label: "Retail shops and local brands.", text: "Online catalogues, ordering support and Google-friendly pages bring in customers from the city and beyond." },
  { label: "Interior, event and real estate businesses.", text: "Portfolio and project galleries show your work, and enquiry forms capture serious buyers." },
  { label: "Startups and service providers.", text: "A clean, credible website lets you launch quickly and look professional from the first day." },
];

const features = [
  "Responsive design that fits phones, tablets and desktops",
  "Fast loading pages",
  "Clear call and WhatsApp buttons",
  "Enquiry and contact forms",
  "On-page SEO basics, including titles, descriptions, headings and clean URLs",
  "Google Maps and business details",
  "Basic security practices and a secure connection",
  "Easy-to-edit content sections",
  "Analytics so you can see what visitors do",
];

const costFactors = [
  "Number of pages and sections",
  "Custom design versus a simpler layout",
  "Features such as ecommerce, bookings, logins or dashboards",
  "Content writing, images and product uploads",
  "Integrations with payment, delivery or other tools",
  "Ongoing maintenance and support",
];

const chooseChecks = [
  "Can they show live websites they have built?",
  "Do they explain what is included and what is extra?",
  "Will the site work well on mobile phones?",
  "Do they think about SEO from the start?",
  "Do you own your website and content after launch?",
  "Is support available after the site goes live?",
];

const faqs = [
  { q: "How much does a website cost in Moradabad?", a: "It depends on pages, design and features. We give a clear quote after a short discussion of your needs." },
  { q: "Can you build a website on a small budget?", a: "Yes. We start with the essential pages and features, then add more as your business grows." },
  { q: "How long does it take to build a website?", a: "A simple business site takes less time than a custom or ecommerce site. We confirm the timeline in your quote." },
  { q: "Will my website work on mobile phones?", a: "Yes. Every site we build is responsive and tested on different screen sizes." },
  { q: "Do you build ecommerce websites?", a: "Yes. We build online stores with product catalogues, ordering and payment support." },
  { q: "Will my website be SEO friendly?", a: "Yes. We set up clean structure, titles, descriptions and speed basics. Ongoing SEO is available as a separate service." },
  { q: "Can I update the website myself?", a: "Yes. We build it so you can change text, images and offers easily, and we train your team." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates and help whenever you need it." },
  { q: "Do you have an office in Moradabad?", a: "Yes. Our office is at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
];

const LabelList = ({ items, className = ulClass, as: Tag = "ul" }) => (
  <Tag className={className}>
    {items.map((item) => (
      <li key={item.label}>
        <strong>{item.label}</strong> {item.text}
      </li>
    ))}
  </Tag>
);

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Affordable Web Development Company in Moradabad
            </h1>

            <p>
              Customers in Moradabad now search on their phones before they
              call, visit or buy. They do this whether they need an exporter, a
              clinic, a school, a bakery or a builder. A website that loads
              slowly, looks outdated or hides your phone number sends those
              customers to a competitor.
            </p>

            <p>
              A strong website does not have to drain your budget. Zentrix
              Infotech is an affordable web development company in Moradabad.
              We build fast, mobile-friendly and search-ready websites and web
              applications for small businesses, startups and growing brands.
              We have delivered 250+ projects for 270+ clients and hold a 4.7
              out of 5 rating. Our goal is a website that earns back its cost
              through enquiries, orders and trust.
            </p>

            <h3 className={h3Class}>What Affordable Web Development Really Means</h3>

            <p>
              Affordable does not mean cheap. A very low quote often hides slow
              pages, copied templates, weak security or no support after launch.
              You then pay again to fix the problems.
            </p>

            <p>For us, affordable means three things:</p>

            <LabelList items={meaningItems} />

            <p>
              This approach protects small budgets and still gives you a
              professional result.
            </p>

            <h3 className={h3Class}>Our Web Development Services in Moradabad</h3>

            <p>Our web development service covers the full range of business needs:</p>

            <LabelList items={services} />

            <p>
              We also offer UI/UX design, mobile apps, software development,
              cloud solutions and digital marketing. Your website, app and
              marketing can then come from one team.
            </p>

            <h3 className={h3Class}>Why Moradabad Businesses Choose Zentrix</h3>

            <LabelList items={whyItems} />

            <h3 className={h3Class}>Our Simple 7-Step Process</h3>

            <LabelList items={steps} as="ol" className={olClass} />

            <p>Each stage ends with your approval, so there are no surprises.</p>

            <h3 className={h3Class}>
              How We Keep Your Cost Low Without Cutting Quality
            </h3>

            <LabelList items={lowCost} />

            <h3 className={h3Class}>Websites for Different Moradabad Businesses</h3>

            <LabelList items={businessTypes} />

            <h3 className={h3Class}>Features Included in a Good Business Website</h3>

            <ul className={ulClass}>
              {features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              We can add booking, online payments, multilingual content,
              customer logins and admin dashboards when your business needs
              them.
            </p>

            <h3 className={h3Class}>Work You Can See</h3>

            <p>
              Our portfolio shows the range of projects we handle. The Buyzaar
              Mart is a retail franchise platform with a multi-category online
              store, delivery management and franchise operations. PS Decor
              presents luxury wedding and event design. Vasterior and Alluring
              Glimpses showcase interior design work. KDEDU serves a large
              education group. HerbsFox sells herbs, spices and wellness
              products online. You can browse these on our{" "}
              <Link href="/portfolio" className={linkClass}>
                portfolio page
              </Link>{" "}
              and judge the quality yourself.
            </p>

            <h3 className={h3Class}>What Affects the Cost of a Website</h3>

            <p>
              Every project is different, so we quote after understanding your
              needs. The main factors are:
            </p>

            <ul className={ulClass}>
              {costFactors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Share your requirements and we will suggest the most practical
              option for your budget.
            </p>

            <h3 className={h3Class}>
              How to Choose the Right Web Development Company
            </h3>

            <p>Before you hire anyone in Moradabad, check these points:</p>

            <ul className={ulClass}>
              {chooseChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>We are happy to answer all of these before you decide.</p>

            <h3 className={h3Class}>Get an Affordable Website for Your Business</h3>

            <p>
              Your next customer is probably searching right now. Let us build a
              website that is ready when they find you. Call us on{" "}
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
              . Tell us about your business and we will suggest the right
              website, a clear plan and a fair quote.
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
              currentSlug="/moradabad/affordable-web-development-company-moradabad"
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