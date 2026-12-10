import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const needs = [
  { label: "Look credible.", text: "Investors, customers and partners will check your website." },
  { label: "Explain the idea clearly.", text: "Visitors should understand the problem you solve within seconds." },
  { label: "Collect interest.", text: "Enquiries, sign-ups, demo requests or orders show whether the idea works." },
  { label: "Launch quickly.", text: "Time spent building is time not spent learning from the market." },
  { label: "Stay flexible.", text: "Your plans will change as you learn, so the website must be easy to improve." },
  { label: "Control costs.", text: "Money saved on development can go into product, people and marketing." },
];

const mvpBenefits = [
  { label: "Test before you invest heavily.", text: "You learn whether customers want your offer before spending on every feature." },
  { label: "Reach the market sooner.", text: "A smaller first version can launch while competitors are still planning." },
  { label: "Reduce risk.", text: "You make bigger decisions using real feedback, not guesses." },
  { label: "Spend wisely.", text: "You build what users actually use." },
];

const stages = [
  { label: "Stage 1: Idea and validation.", text: "You are testing whether people care. A single landing page with a clear promise and a sign-up or enquiry form can be enough. It lets you collect interest and talk to early users." },
  { label: "Stage 2: MVP.", text: "You have early interest and need a working product. This might be a simple web application, an online store, a booking tool or a service platform with only the core features." },
  { label: "Stage 3: Launch.", text: "You are ready to meet the market. You need a professional website, a clear message, fast pages, tracking and a way to handle enquiries or orders." },
  { label: "Stage 4: Growth.", text: "Customers are arriving, and you want to serve them better. You add features, improve speed, strengthen SEO and support marketing campaigns." },
  { label: "Stage 5: Scale.", text: "Your user base and team are growing. You need stronger structure, better performance, integrations and dependable maintenance." },
];

const services = [
  { label: "Startup websites.", text: "Clean, credible sites that explain your idea and build trust with customers and investors." },
  { label: "Landing pages.", text: "Quick pages for idea testing, early sign-ups, launches and ad campaigns." },
  { label: "MVP development.", text: "A focused first version of your web application with the core features users need." },
  { label: "Web application development.", text: "Dashboards, portals, booking systems, marketplaces and internal tools." },
  { label: "Ecommerce development.", text: "Online stores for product startups, from catalogue to checkout." },
  { label: "UI/UX design.", text: "Simple, clear layouts and user journeys that make a new product easy to understand." },
  { label: "Mobile app development.", text: "Native and cross-platform apps for iOS and Android when your product needs them." },
  { label: "Cloud setup and deployment.", text: "Hosting and scalable infrastructure so your product can handle growth." },
  { label: "SEO and digital marketing.", text: "Support to help early customers find you." },
  { label: "Maintenance and support.", text: "Updates, fixes and improvements as your product learns and grows." },
];

const choices = [
  { label: "Build", text: "the parts that make your startup unique." },
  { label: "Use ready tools", text: "for standard needs such as email, payments, analytics and chat, when they fit." },
  { label: "Connect systems", text: "so your website, payments, delivery and customer follow-up work together." },
];

const ideas = [
  { label: "Ecommerce and direct-to-consumer brands.", text: "Online stores for products such as food, wellness, fashion, home decor and handicrafts." },
  { label: "Marketplaces and franchise platforms.", text: "Websites where several sellers or outlets work together, similar in spirit to retail franchise platforms we have built." },
  { label: "Service startups.", text: "Booking, quotation and customer management for repair, home services, consulting and agencies." },
  { label: "Education and training startups.", text: "Course pages, admissions, student resources and online learning support." },
  { label: "Healthcare and wellness startups.", text: "Clear service pages, appointment options and trust-building content." },
  { label: "Travel, hospitality and event startups.", text: "Booking, enquiry and gallery features for resorts, tours and events." },
  { label: "Business software startups.", text: "Dashboards, portals and tools that help other businesses work better." },
  { label: "Local startups going online.", text: "Shops and service businesses that are moving from offline to digital." },
];

const process = [
  { label: "Founder discussion.", text: "We learn about your idea, customers, competitors, budget and timeline." },
  { label: "Scope and priorities.", text: "Together we separate must-have features from nice-to-have ones." },
  { label: "Plan and quote.", text: "You receive a clear plan, deliverables and quotation." },
  { label: "Design.", text: "You review layouts on desktop and mobile and give feedback." },
  { label: "Build in stages.", text: "We develop in small steps so you can see progress and change direction early." },
  { label: "Testing.", text: "We check speed, forms, links, security basics and different devices." },
  { label: "Launch.", text: "We take the product live and show your team how to manage it." },
  { label: "Learn and improve.", text: "We help you review user behaviour and plan the next improvements." },
];

const checklist = [
  "What problem are you solving, and for whom?",
  "How will the website or product help you earn or learn?",
  "What is the single most important action a visitor should take?",
  "Who are your top three competitors, and what do they do well?",
  "Which features are essential for the first version?",
  "What is your launch target date and why?",
  "Who will provide content, photos and product details?",
  "What is your budget range for the first stage?",
  "How will you bring visitors to the site?",
];

const mistakes = [
  { label: "Building too much, too soon.", text: "Features that nobody asked for burn time and money." },
  { label: "Waiting for perfection.", text: "A good first version in the market teaches more than a perfect one that never launches." },
  { label: "Unclear message.", text: "If visitors cannot understand your idea in a few seconds, they leave." },
  { label: "Ignoring mobile.", text: "Many users will see your product on a phone first." },
  { label: "No way to measure.", text: "Without analytics, you cannot learn what works." },
  { label: "Forgetting follow-up.", text: "A form is useful only if someone answers quickly." },
  { label: "Weak ownership terms.", text: "Founders should own their code, design and content. Agree this in writing." },
  { label: "Treating the website as finished.", text: "A startup site should improve continuously as the business learns." },
];

const costFactors = [
  "Type of product, such as a website, store, web app or mobile app",
  "Number of pages and features in the first version",
  "Level of custom design",
  "Integrations with payments, delivery or other tools",
  "Content, product uploads and branding support",
  "Ongoing maintenance and improvements",
];

const whyUs = [
  { label: "Local office.", text: "Meet us at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
  { label: "Experience.", text: "250+ projects, 270+ clients and a 4.7 out of 5 rating." },
  { label: "One team.", text: "Web development, UI/UX, mobile apps, software, cloud and digital marketing together." },
  { label: "Practical advice.", text: "We suggest what to build first, not the biggest option." },
  { label: "Support after launch.", text: "Help is available as your startup evolves." },
];

const faqs = [
  { q: "What is an MVP?", a: "It is the simplest working version of your idea that real users can try so you can learn." },
  { q: "Can you build a website for a startup on a small budget?", a: "Yes. We start with the essential features and add more as your startup grows." },
  { q: "How long does it take to build a startup website or MVP?", a: "It depends on scope and features. We confirm the timeline in your quote." },
  { q: "Can you build web and mobile apps?", a: "Yes. We build websites, web applications and mobile apps for iOS and Android." },
  { q: "Do I own the code and design?", a: "Yes. We agree ownership of the product, design and content in writing." },
  { q: "Can you keep my idea confidential?", a: "Yes. We can sign a confidentiality agreement before discussing your idea." },
  { q: "Can I add features later?", a: "Yes. We build a flexible foundation so new features can be added without starting over." },
  { q: "Can you help with marketing after launch?", a: "Yes. We offer SEO and digital marketing to help early customers find you." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates and improvements when you need them." },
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
              Web Development for Startups in Moradabad
            </h2>

            <p>
              Starting a business takes courage, and every rupee and every week
              matters. As a founder, you have to prove your idea, win early
              customers and look credible, often with a small team and a tight
              budget. The wrong website can waste months and money. The right
              one helps you launch quickly, learn from real users and grow with
              confidence.
            </p>

            <p>
              Zentrix Infotech is a web development company in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. Our web development service for startups
              helps founders move from idea to a working product or website,
              without overbuilding and without losing sight of the business
              goal.
            </p>

            <h3 className={h3Class}>
              What Startups Really Need From Web Development
            </h3>

            <p>
              A startup does not need the biggest website. It needs the right
              one at the right time. Most early-stage founders need to:
            </p>

            <LabelList items={needs} />

            <p>
              We design the project around these needs, not around a long list
              of features.
            </p>

            <h3 className={h3Class}>Think MVP First</h3>

            <p>
              MVP means minimum viable product. It is the simplest version of
              your idea that real users can try and that teaches you something
              useful. It is not a poor-quality product. It is a focused one.
            </p>

            <p>An MVP approach helps you:</p>

            <LabelList items={mvpBenefits} />

            <p>
              We help you decide what goes in the first version and what waits.
              A good question to ask for every feature is simple: will this help
              us learn or earn in the next few months? If not, it can wait.
            </p>

            <h3 className={h3Class}>
              The Startup Journey and What We Build at Each Stage
            </h3>

            <LabelList items={stages} />

            <p>
              We can support you at any stage and help the product evolve
              without needing to start over each time.
            </p>

            <h3 className={h3Class}>Our Web Development Services for Startups</h3>

            <LabelList items={services} />

            <h3 className={h3Class}>
              Build, Buy or Connect: Smart Choices to Save Time
            </h3>

            <p>
              Not everything has to be built from scratch. Good development
              means choosing wisely.
            </p>

            <LabelList items={choices} />

            <p>
              We recommend the approach that suits your goals, timeline and
              budget, and we explain our reasoning in plain language. The
              technology choice depends on your project, so we decide it with
              you after understanding your needs.
            </p>

            <h3 className={h3Class}>Startup Ideas We Can Support</h3>

            <LabelList items={ideas} />

            <h3 className={h3Class}>Our Experience</h3>

            <p>
              Our portfolio shows the range of products we build. The Buyzaar
              Mart is a retail franchise platform with a multi-category online
              store, delivery management and franchise operations. HerbsFox is
              an online marketplace for herbs, spices and wellness products. PS
              Decor presents wedding and event design, and Vasterior and
              Alluring Glimpses showcase interior design studios. KDEDU serves
              an education group. Clients have shared that their sites look
              professional, are easy to use and, in some cases, helped bring in
              more enquiries. This experience across industries helps us guide
              founders on structure, user journeys and priorities.
            </p>

            <h3 className={h3Class}>Our Startup-Friendly Process</h3>

            <LabelList items={process} ordered />

            <p>
              You approve each stage, which keeps you in control of both the
              product and the budget.
            </p>

            <h3 className={h3Class}>A Founder Checklist Before You Start</h3>

            <p>
              Answer these questions before your first call. If you cannot
              answer all of them, we can work through them together.
            </p>

            <PlainList items={checklist} />

            <h3 className={h3Class}>Common Startup Website Mistakes</h3>

            <LabelList items={mistakes} />

            <h3 className={h3Class}>You Own Your Product</h3>

            <p>
              Your idea and your product belong to you. We agree ownership of
              the website, design, content and project files in writing before
              work starts. We can also sign a confidentiality agreement when
              your idea needs protection. You receive access details and
              handover support so you are never locked in.
            </p>

            <h3 className={h3Class}>Plan for Growth</h3>

            <p>
              A first version should be light, but it should not trap you. We
              structure pages, features and systems so that new products,
              languages, integrations and user types can be added later. When
              you are ready, we can also support growth through SEO, social
              media and paid campaigns.
            </p>

            <h3 className={h3Class}>What Affects the Cost for a Startup</h3>

            <p>
              We quote after understanding your needs, because every startup is
              different. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Share your budget honestly and we will suggest a first version
              that delivers the most learning for the money, with a clear plan
              for what comes next.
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
              . Share your idea and we will help you plan the first version.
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
              currentSlug="/moradabad/web-development-for-startups-in-moradabad"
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