import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const whyNeed = [
  { label: "Customers search online first.", text: "People look up shops, clinics, classes and services before they decide where to go." },
  { label: "It builds trust.", text: "A professional website with real contact details tells customers that your business is genuine." },
  { label: "It works all day.", text: "Your shop closes in the evening, but your website keeps answering questions, showing products and collecting enquiries." },
  { label: "It reaches beyond your lane.", text: "You can serve customers from other parts of Moradabad, other cities and even other states." },
  { label: "It supports every other effort.", text: "Your visiting card, social media pages, ads and Google listing can all point to one place that explains your business properly." },
  { label: "You control the message.", text: "On your own website, you decide how your business is presented, instead of depending only on social media platforms." },
];

const essentials = [
  { label: "A clear home page.", text: "In a few seconds, visitors should know what you do, where you are and how to contact you." },
  { label: "Service or product pages.", text: "Explain what you offer in simple language, with photos and key details." },
  { label: "An About page.", text: "Share who you are, how long you have been working and what makes you reliable." },
  { label: "Contact details and map.", text: "Show your phone number, WhatsApp number, address, working hours and a map." },
  { label: "An enquiry form.", text: "Let visitors send a message without having to call." },
  { label: "Customer feedback.", text: "Real reviews or testimonials help new customers trust you." },
  { label: "Mobile-friendly design.", text: "Most visitors will see your site on a phone, so it must be easy to read and tap." },
];

const canWait = [
  "Complex animations",
  "Large blog sections",
  "Customer login areas",
  "Advanced booking systems",
  "Multiple languages, unless your customers clearly need them",
  "Many extra integrations",
];

const stages = [
  { label: "Stage 1: Get online.", text: "A simple, professional website with core pages, contact options and basic search setup. The goal is a credible presence and a steady flow of calls and enquiries." },
  { label: "Stage 2: Get found.", text: "Add more service pages, improve your Google business listing, publish helpful content and begin SEO work. The goal is to appear when local customers search." },
  { label: "Stage 3: Get more from it.", text: "Add ecommerce, bookings, customer accounts or marketing campaigns. The goal is to turn the website into a growing source of orders and leads." },
];

const services = [
  { label: "Business websites.", text: "Clean, professional sites with the pages and features your business needs." },
  { label: "Landing pages.", text: "Focused pages for an offer, launch or advertising campaign." },
  { label: "Small ecommerce stores.", text: "Online catalogues and ordering for shops that want to sell beyond their area." },
  { label: "Website redesign.", text: "A better look, faster speed and mobile experience for an old website." },
  { label: "UI/UX design.", text: "Layouts that guide visitors to call, message or buy." },
  { label: "Web applications.", text: "Simple booking tools, portals and dashboards when your business is ready." },
  { label: "Maintenance and support.", text: "Updates, fixes and improvements after launch." },
  { label: "SEO and digital marketing.", text: "Support to help local customers find your site." },
];

const businessTypes = [
  { label: "Local shops and retailers.", text: "Show your range, location and offers, and let customers contact you quickly." },
  { label: "Clinics and healthcare practices.", text: "Explain services, introduce doctors and make appointments easy." },
  { label: "Schools, coaching centres and institutes.", text: "Share courses, admission details and notices in one place." },
  { label: "Restaurants, bakeries and food sellers.", text: "Present your menu, photos and ordering options." },
  { label: "Interior designers, event planners and studios.", text: "Use a portfolio to show your work." },
  { label: "Handicraft makers and small exporters.", text: "Show your products and receive enquiries from buyers." },
  { label: "Service providers.", text: "Electricians, consultants, repair services and agencies can explain their services and build trust." },
  { label: "Startups.", text: "A neat, credible website helps a new business look established." },
];

const process = [
  { label: "Discovery call.", text: "We learn about your business, customers and goals in plain language." },
  { label: "Plan and quote.", text: "You receive a clear list of pages, features, timeline and cost." },
  { label: "Design.", text: "You see the layout on desktop and mobile and share feedback." },
  { label: "Development.", text: "We build the site and keep you updated." },
  { label: "Testing.", text: "We check speed, forms, links and different devices." },
  { label: "Launch.", text: "We take the site live and show you how to update it." },
  { label: "Support.", text: "We stay available when you need changes or help." },
];

const needs = [
  "Your business name, logo and brand colours",
  "A short description of your business and services",
  "Photos of your shop, products or work",
  "Contact details and working hours",
  "Customer testimonials, if you have them",
  "Examples of websites you like",
];

const mistakes = [
  { label: "Choosing only on price.", text: "A very low quote can hide slow pages, copied designs or no support. Ask what is included." },
  { label: "Skipping mobile testing.", text: "If the site is hard to use on a phone, many visitors leave." },
  { label: "Hiding contact details.", text: "Make phone, WhatsApp and the enquiry form easy to find." },
  { label: "Using poor photos.", text: "Clear, real photos build more trust than generic images." },
  { label: "Never updating.", text: "An outdated website with old offers and prices damages trust." },
  { label: "Not owning the website.", text: "Make sure the domain, hosting access and content belong to you." },
  { label: "Forgetting search.", text: "A good website still needs basic SEO so people can find it." },
];

const costFactors = [
  "Number of pages",
  "Design requirements",
  "Special features such as online ordering or bookings",
  "Content writing, photos and product uploads",
  "Integrations with other tools",
  "Ongoing maintenance and marketing support",
];

const whyUs = [
  { label: "Local office.", text: "Visit us at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
  { label: "Experience.", text: "250+ projects, 270+ clients and a 4.7 out of 5 rating." },
  { label: "One team.", text: "Websites, apps, software, cloud, UI/UX and digital marketing under one roof." },
  { label: "Plain communication.", text: "No heavy jargon, only clear explanations." },
  { label: "Support after launch.", text: "Help is available whenever you need it." },
];

const faqs = [
  { q: "Does a small business really need a website?", a: "Yes. Customers check businesses online first, and a website builds trust and brings enquiries." },
  { q: "What pages should a small business website have?", a: "Start with home, services or products, about, contact and an enquiry form." },
  { q: "How long does it take to build a small business website?", a: "A simple site is quicker than a custom one. We confirm the timeline in your quote." },
  { q: "Can I start small and add features later?", a: "Yes. We build a solid first version and add features as your business grows." },
  { q: "Will my website work on mobile phones?", a: "Yes. We design and test every site for phones, tablets and desktops." },
  { q: "Can I update the website myself?", a: "Yes. We build it for easy updates and train you to manage content." },
  { q: "Will customers find my website on Google?", a: "We set up SEO basics. Ongoing SEO helps you rank for local searches." },
  { q: "Do I own my website?", a: "Yes. We agree ownership of the website and content in writing." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates and help whenever you need it." },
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
              Web Development for Small Business in Moradabad
            </h2>

            <p>
              Running a small business means doing many jobs at once. You handle
              customers, stock, staff, payments and marketing, often with
              limited time and money. A website should make that work easier,
              not add another headache.
            </p>

            <p>
              Today, customers in Moradabad check a business online before they
              call or visit. They look at your services, photos, address and
              reviews, often on a phone. A small business with a clear,
              professional website looks reliable and gets found. A business
              with no website, or a poor one, loses those customers quietly.
            </p>

            <p>
              Zentrix Infotech is a web development company in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. Our small business web development service
              is built for owners who want a practical website, a clear plan and
              no confusing technical talk.
            </p>

            <h3 className={h3Class}>Why a Small Business Needs a Website</h3>

            <LabelList items={whyNeed} />

            <h3 className={h3Class}>What a Small Business Website Needs First</h3>

            <p>You do not need a huge website to start. Begin with the essentials.</p>

            <LabelList items={essentials} ordered />

            <p>
              These pages cover the needs of most small businesses. Everything
              else can come later.
            </p>

            <h3 className={h3Class}>What Can Wait</h3>

            <p>
              Many small business owners spend money on features they do not
              need yet. These can usually wait until the business is ready:
            </p>

            <PlainList items={canWait} />

            <p>
              We help you decide what to build now and what to add later, so
              your budget goes where it brings results.
            </p>

            <h3 className={h3Class}>A Three-Stage Plan for Growth</h3>

            <LabelList items={stages} />

            <p>
              You do not have to commit to all three at once. A website built
              with growth in mind can move from stage to stage without starting
              over.
            </p>

            <h3 className={h3Class}>
              Our Web Development Services for Small Businesses
            </h3>

            <LabelList items={services} />

            <h3 className={h3Class}>
              Websites for Different Small Businesses in Moradabad
            </h3>

            <LabelList items={businessTypes} />

            <h3 className={h3Class}>What Our Clients Say About Their Websites</h3>

            <p>
              Clients across industries have shared feedback about the websites
              we built. Interior and design studios told us their sites look
              modern and are easy to navigate. A wedding and event brand said
              its site showcases their work and helped bring more client
              enquiries. A bakery described its website as inviting and simple
              for customers to order from. A hospital shared that its site makes
              appointment booking easy. Our portfolio includes The Buyzaar Mart,
              PS Decor, Vasterior, Alluring Glimpses, KDEDU and HerbsFox. You
              can open them and judge the work yourself.
            </p>

            <h3 className={h3Class}>Our Simple Process</h3>

            <LabelList items={process} ordered />

            <p>You approve each stage, so there are no surprises.</p>

            <h3 className={h3Class}>What We Need From You</h3>

            <p>A website launches faster when you share:</p>

            <PlainList items={needs} />

            <p>
              If you do not have these ready, we can guide you on what to
              collect first.
            </p>

            <h3 className={h3Class}>Common Mistakes Small Businesses Make</h3>

            <LabelList items={mistakes} />

            <h3 className={h3Class}>You Stay in Control</h3>

            <p>
              We agree in writing that the website and content belong to your
              business. We give you access details and show you how to manage
              text, images and offers. You are never locked in and never
              dependent on one person to change a phone number.
            </p>

            <h3 className={h3Class}>Keeping Your Website Healthy</h3>

            <p>
              A website needs regular care, like a shop. We can help with
              software updates, security checks, content changes, backups and
              new features. A little regular maintenance prevents bigger
              problems later.
            </p>

            <h3 className={h3Class}>What Affects the Cost</h3>

            <p>
              We quote after understanding your needs, because every business is
              different. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Tell us your budget honestly, and we will recommend what to build
              first for the best value.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix in Moradabad</h3>

            <LabelList items={whyUs} />

            <p>
              Call us on{" "}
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
              . Tell us about your business and we will suggest the right
              website for it.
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
              currentSlug="/moradabad/web-development-for-small-business-in-moradabad"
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