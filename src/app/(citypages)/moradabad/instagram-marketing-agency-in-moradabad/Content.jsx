import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const whyInstagram = [
  { label: "Visual products sell themselves.", text: "Handicrafts, brassware, fashion, jewellery, interiors, food and events look better in photos and short videos than in plain text." },
  { label: "Local discovery is growing.", text: "People search by location, follow nearby businesses and check recent posts before visiting." },
  { label: "Direct conversations are easy.", text: "A customer can message you in seconds to ask a price, check availability or book a slot." },
  { label: "Trust is built in public.", text: "Comments, Stories, reviews and behind-the-scenes content show that a business is real and active." },
  { label: "Ads can be targeted.", text: "Paid promotion lets you reach people by location, age group and interests, so your budget is not wasted on the wrong audience." },
];

const serviceBlocks = [
  { title: "Profile Setup and Optimisation", text: "First impressions count. We improve your profile name, bio, profile picture, highlights, contact buttons and link so that a new visitor understands who you are and what to do next within seconds." },
  { title: "Content Strategy", text: "We define what your Instagram should talk about, who it speaks to and in what tone. Most strong accounts rely on a few clear content themes, such as products or services, customer stories, education, offers and behind-the-scenes moments." },
  { title: "Content Calendar and Creative Design", text: "We plan posts, carousels, Stories and Reels in advance and design visuals that match your brand. A consistent look and regular schedule make your page easier to recognise and trust." },
  { title: "Reels and Short Video Support", text: "Short videos are a major way people discover new accounts. We plan Reel ideas, scripts, captions and cover designs. If your project needs video shooting or editing, we will confirm the scope with you at the start." },
  { title: "Stories and Highlights", text: "Stories keep your audience engaged day to day through offers, polls, updates and reminders. Highlights then organise your best information, such as services, prices, reviews and FAQs, in one place." },
  { title: "Instagram Ads", text: "Paid campaigns help you reach beyond your followers. We set up objectives, audiences, creatives, budgets and tracking for goals such as enquiries, store visits, launches or traffic to your website." },
  { title: "Community and Message Management", text: "Replies matter. We help you respond to comments and messages quickly and politely, and we can set up simple reply guides so enquiries do not get lost." },
  { title: "Reporting and Improvement", text: "We track what matters, including reach, engagement, profile visits, messages, link clicks and enquiries, and explain what is working and what to change next." },
];

const industries = [
  { label: "Handicraft and export businesses:", text: "showcase product details, craftsmanship, packaging and finished orders, and use clear links or messages for catalogue and quotation requests." },
  { label: "Healthcare:", text: "share educational health tips, doctor introductions and facility updates with careful, ethical messaging. Patient privacy comes first, and we avoid exaggerated claims. Our hospital client reported a steady rise in patient enquiries through Google and social media after our marketing work." },
  { label: "Education and training:", text: "highlight courses, events, student activities and admission updates. A shooting institute client told us that targeted ads helped their grand opening and that they now consistently receive student enquiries through Instagram and Google." },
  { label: "Retail, pharmacy and local shops:", text: "share new arrivals, offers and store visits. A pharmacy client said people now discover them through search and social ads, with orders and footfall growing steadily." },
  { label: "Building materials and real estate:", text: "show completed projects, product ranges and site updates to attract dealers, builders and buyers. A tiles dealer client noted improved local visibility and a steady flow of enquiries through social media and search." },
  { label: "Restaurants, bakeries and events:", text: "use mouth-watering visuals, menus, offers and event highlights to bring customers through the door." },
  { label: "Interior design and lifestyle brands:", text: "let high-quality photos and project stories lead, with a clear way to book a consultation." },
];

const process = [
  { label: "Discovery.", text: "We learn about your business, customers, competitors and goals, and look at your current Instagram account if you have one." },
  { label: "Audit.", text: "We review your profile, content, posting habits, engagement and any running ads." },
  { label: "Strategy.", text: "We choose content themes, posting rhythm, goals and a realistic budget." },
  { label: "Creative and content.", text: "We prepare the first month of posts, Stories and Reels for your approval." },
  { label: "Launch.", text: "We publish on schedule, start paid campaigns where they make sense and monitor early response." },
  { label: "Engage.", text: "We help manage comments and messages so interest is followed up." },
  { label: "Measure and refine.", text: "Each month you receive a clear report, and we adjust content, audiences and budgets based on real results." },
];

const starterPlan = [
  { label: "Week 1:", text: "fix the profile, bio, highlights and contact options, and collect product or service photos." },
  { label: "Week 2:", text: "publish three to four posts and a few Stories introducing your business and best offerings." },
  { label: "Week 3:", text: "add Reels, customer stories and a clear offer or call to action." },
  { label: "Week 4:", text: "review what got the most reach and messages, then plan the next month around it." },
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Instagram supported by the rest of your digital presence:", text: "we also build websites, landing pages and run search and social campaigns, so people who click from Instagram land somewhere that works." },
  { label: "A Moradabad team:", text: "we understand local customers, festivals, seasons and buying habits." },
  { label: "Clear, honest reporting:", text: "we measure enquiries and customer actions, not only likes." },
  { label: "Responsible growth:", text: "we do not buy followers, use fake engagement or promise viral results. Real audiences build real businesses." },
];

const costFactors = [
  "How many posts, Stories and Reels you need each month",
  "The amount of custom design and video work required",
  "Whether you want organic growth only or paid campaigns as well",
  "Advertising spend, which is paid to the platform and is separate from service fees",
  "Message and comment management needs",
  "The number of products, branches or accounts involved",
];

const mistakes = [
  "Posting randomly without a plan or theme",
  "Using low-quality photos or inconsistent designs",
  "Leaving messages and comments unanswered",
  "Buying followers instead of attracting real customers",
  "Running ads without a clear offer or landing page",
  "Ignoring the bio, highlights and contact options",
  "Measuring only likes and not enquiries",
];

const faqs = [
  { q: "What does an Instagram marketing agency do?", a: "It plans content, designs posts, runs Reels and ads, manages engagement and reports results to grow your business on Instagram." },
  { q: "Is Instagram marketing useful for small businesses in Moradabad?", a: "Yes. It helps local shops, clinics, brands and service providers reach nearby customers affordably." },
  { q: "Do you run Instagram ads?", a: "Yes. We set up targeting, creatives, budgets and tracking for enquiries, launches and website traffic." },
  { q: "Will you create Reels?", a: "We plan Reel ideas, scripts and captions. We confirm any video shooting or editing needs at the start." },
  { q: "How many followers will I get?", a: "We cannot promise follower counts. We focus on real audiences, enquiries and customer actions." },
  { q: "Do you buy followers or likes?", a: "No. Fake engagement harms your reputation. We grow accounts through real content and targeted promotion." },
  { q: "How much does Instagram marketing cost?", a: "Cost depends on content volume, design needs and ad spend. Share your goals for a clear written proposal." },
  { q: "How long before I see results?", a: "Ads can bring enquiries sooner. Organic growth builds over months. We set realistic expectations after reviewing your account." },
  { q: "Can you manage my existing Instagram account?", a: "Yes. We audit it first, then improve the profile, content and engagement." },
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
              Instagram Marketing Agency in Moradabad
            </h2>

            <p>
              Instagram is where many customers now discover what to buy, where
              to eat, which clinic to visit and which brand to trust. They
              scroll Reels, check a business profile, read comments, send a
              message and decide, often within minutes. For a business in
              Moradabad, a well-run Instagram presence can turn that quiet
              scrolling into enquiries, bookings, orders and footfall.
            </p>

            <p>
              Zentrix Infotech helps Moradabad businesses plan, create and run
              Instagram marketing as part of our digital marketing services. We
              combine strategy, creative design, content, paid promotion and
              reporting, and we connect your profile to a website or landing
              page so interest turns into action. Our office is at 12/11, Buddhi
              Vihar Phase 2, Moradabad, so planning sessions can happen in
              person.
            </p>

            <h3 className={h3Class}>Why Instagram Matters for Moradabad Businesses</h3>

            <p>
              Moradabad has a wide mix of businesses, and Instagram suits many of
              them because it is visual, local and easy to act on.
            </p>

            <LabelList items={whyInstagram} />

            <p>
              Instagram is not right for every business, and it should not be
              your only channel. A good agency will tell you honestly where it
              fits in your wider plan.
            </p>

            <h3 className={h3Class}>Our Instagram Marketing Services</h3>

            <p>
              Instagram marketing is part of Zentrix Infotech&apos;s wider social
              media and digital marketing work. Our homepage lists Instagram
              among our active social profiles, and our clients include
              businesses that now receive enquiries through Instagram and Google.
            </p>

            {serviceBlocks.map((block) => (
              <div key={block.title} className="space-y-3">
                <h4 className={h4Class}>{block.title}</h4>
                <p>{block.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>Instagram Marketing Ideas by Industry</h3>

            <LabelList items={industries} />

            <h3 className={h3Class}>Our Instagram Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>A Simple 30-Day Starter Plan</h3>

            <LabelList items={starterPlan} />

            <p>This plan can be done in-house or with our support.</p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>What Affects the Cost of Instagram Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              A focused plan that you can sustain month after month usually
              performs better than a large plan that stops after two weeks.
            </p>

            <h3 className={h3Class}>Common Instagram Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Instagram Marketing in Moradabad</h3>

            <p>
              Tell us about your business, your customers and what you want from
              Instagram, whether that is more enquiries, store visits, bookings
              or brand awareness. We will suggest a practical plan to begin.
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
                  to discuss your goals.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/instagram-marketing-agency-in-moradabad"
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