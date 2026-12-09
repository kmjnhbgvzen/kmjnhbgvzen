import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const whyWork = [
  { label: "Local targeting:", text: "show your ad to people in Moradabad or the specific areas and nearby towns you serve." },
  { label: "Flexible budgets:", text: "start small, learn what works and scale gradually." },
  { label: "Many ad formats:", text: "images, videos, carousels and Stories suit different goals." },
  { label: "Direct response options:", text: "people can call, message you, fill a form or visit your website straight from the ad." },
  { label: "Retargeting:", text: "you can remind people who visited your website or engaged with your page." },
  { label: "Placement on Instagram too:", text: "the Meta ad system can also show campaigns on Instagram, extending your reach." },
];

const serviceBlocks = [
  { title: "Strategy and Goal Setting", text: "We start by deciding what the ads should achieve: calls, messages, form leads, store visits, bookings, orders or brand awareness. A clear goal shapes every other decision." },
  { title: "Audience Research and Targeting", text: "We define your audience using location, age range, interests and past interactions with your business. We test different audiences to learn which respond best." },
  { title: "Creative Design and Ad Copy", text: "Your ad has only a moment to earn attention. We design images, videos and carousels, and write short, clear copy with a strong call to action. Creative stays consistent with your brand." },
  { title: "Campaign Setup", text: "We set up campaigns, ad sets and ads with the right objectives, budgets, schedules and placements, and make sure tracking is in place before anything goes live." },
  { title: "Lead Generation and Messaging Ads", text: "For businesses that rely on enquiries, we can use lead forms and click-to-message ads, so interested people can contact you quickly. We also help you prepare simple reply guides so leads are followed up promptly." },
  { title: "Landing Page Support", text: "An ad is only half the journey. We design and build landing pages with clear offers, short forms, visible call and WhatsApp buttons and fast loading on mobile." },
  { title: "Retargeting Campaigns", text: "We remind website visitors, page followers and people who engaged with earlier ads about your offer, which often helps move interested people towards action." },
  { title: "Tracking and Reporting", text: "We set up tracking for calls, forms, messages and website actions, and give you clear reports that explain what the numbers mean and what we plan to change next." },
  { title: "Ongoing Optimisation", text: "Ads need regular attention. We review audiences, creatives, budgets and placements, pause what is not working and put more behind what is." },
];

const industries = [
  { label: "Exporters and manufacturers:", text: "reach business buyers, distributors and dealers with product showcases and enquiry-focused offers, supported by a catalogue page." },
  { label: "Healthcare:", text: "promote appointment booking, health camps and awareness content, following ad policies and ethical guidelines. Patient privacy comes first. Our hospital client reported a consistent rise in patient enquiries through Google and social media after our marketing efforts." },
  { label: "Retail, pharmacy and local shops:", text: "promote offers, new arrivals and store visits to nearby customers. A pharmacy client told us people now discover them through search and social ads, with orders and footfall growing steadily." },
  { label: "Real estate and construction:", text: "attract property buyers and dealers with project ads and lead forms. A real estate client said our campaigns generated quality leads and increased footfall at the site." },
  { label: "Education and training:", text: "drive admission enquiries and event registrations. A shooting institute client said targeted ads helped their grand opening and continue to bring student enquiries." },
  { label: "Hospitality and events:", text: "promote seasonal offers, packages and bookings. A resort client noted a boost in bookings during peak seasons." },
  { label: "Franchise and expanding brands:", text: "generate franchise enquiries and local awareness. A retail franchise client reported quality franchise enquiries and stronger brand visibility across Delhi NCR after our campaigns." },
  { label: "Building materials and dealers:", text: "reach builders, contractors and dealers with product ranges and local offers. A tiles dealer client noted improved local visibility and steady enquiries." },
];

const process = [
  { label: "Discovery.", text: "We learn about your business, customers, offers and goals." },
  { label: "Audit.", text: "We review your Facebook page, website, any past ads and the tracking already in place." },
  { label: "Plan.", text: "We agree the objective, audiences, budget range and the creative direction." },
  { label: "Build.", text: "We design the ads and landing page, and set up tracking." },
  { label: "Launch.", text: "We start campaigns at a controlled budget and watch early performance closely." },
  { label: "Test.", text: "We compare audiences, creatives and offers to learn what works best." },
  { label: "Report and improve.", text: "You receive regular reports, and we adjust every month based on real data." },
];

const performance = [
  { label: "A clear offer:", text: "people should immediately understand what you are offering and why it matters." },
  { label: "A strong first line or image:", text: "the first second decides whether someone keeps scrolling." },
  { label: "Simple copy:", text: "short sentences in language your customers use, in English, Hindi or both." },
  { label: "One call to action:", text: "call, message, book or visit, not five options at once." },
  { label: "A mobile-friendly landing page:", text: "most clicks come from phones." },
  { label: "Fast follow-up:", text: "an enquiry that waits a day is often lost." },
  { label: "Regular testing:", text: "small changes to audience, image or headline can change results." },
];

const costFactors = [
  { label: "Ad spend:", text: "the budget you pay to Facebook, which is separate from agency fees" },
  { label: "Competition:", text: "how many other advertisers target the same audience" },
  { label: "Offer and creative quality:", text: "strong ads usually need less spend for the same response" },
  { label: "Audience size and location:", text: "broader or narrower targeting changes how far budget goes" },
  { label: "Landing page and follow-up quality:", text: "these decide how many clicks become real customers" },
  { label: "Campaign management scope:", text: "the number of campaigns, creatives and reports" },
];

const whyUs = [
  { label: "Experience across industries:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Ads connected to your website:", text: "we build websites and landing pages, so your clicks land somewhere that works." },
  { label: "A Moradabad team:", text: "we understand local customers, seasons and festivals." },
  { label: "Clear reporting:", text: "we measure calls, enquiries and customer actions, not only clicks and likes." },
  { label: "Honest expectations:", text: "we do not guarantee leads, sales or fixed costs. We promise careful work, transparent tracking and steady improvement." },
  { label: "Policy-aware advertising:", text: "we follow platform rules and use ethical practices, with extra care for sensitive categories such as healthcare." },
];

const mistakes = [
  "Boosting posts without a clear goal or audience",
  "Sending clicks to a slow or confusing page",
  "Using too many offers or calls to action in one ad",
  "Targeting everyone instead of a defined audience",
  "Changing campaigns every day before they have time to learn",
  "Ignoring messages and leads once they arrive",
  "Measuring clicks and likes instead of enquiries and orders",
  "Spending without tracking where customers come from",
];

const faqs = [
  { q: "What does a Facebook ads agency do?", a: "It plans, creates and manages your Facebook ads, tracks results and improves campaigns to bring more enquiries or sales." },
  { q: "Are Facebook ads good for small businesses in Moradabad?", a: "Yes. You can target nearby customers and start with a small, controlled budget." },
  { q: "Do you also run Instagram ads?", a: "Yes. Meta campaigns can run on both Facebook and Instagram, depending on your goal." },
  { q: "Can you generate leads for my business?", a: "We can run lead form and click-to-message campaigns. We cannot guarantee lead numbers or costs." },
  { q: "How much does Facebook ads management cost?", a: "Cost depends on your scope and goals. Ad spend is paid to Facebook separately. Share your goals for a clear proposal." },
  { q: "How much should I spend on ads?", a: "Start with a modest test budget, learn what works, then scale. We help you set a sensible amount." },
  { q: "How soon will I see results?", a: "Ads can bring enquiries within days, but good results usually need testing and adjustment over several weeks." },
  { q: "Do you design the ad creatives?", a: "Yes. We design images, videos and carousels and write ad copy to match your brand." },
  { q: "Will I get reports?", a: "Yes. You receive regular reports on calls, messages, leads and what we plan to improve." },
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
              Facebook Ads Agency in Moradabad
            </h2>

            <p>
              Most people in Moradabad already spend part of their day on
              Facebook. They check updates, watch videos, join local groups and
              notice what nearby businesses are offering. That makes Facebook
              advertising one of the most practical ways to put your business in
              front of the right people, at a budget you control.
            </p>

            <p>
              Zentrix Infotech runs Facebook ads for Moradabad businesses as
              part of our digital marketing services. We handle the full
              process: strategy, audience targeting, creative design, ad copy,
              landing pages, tracking and monthly reporting. Our office is at
              12/11, Buddhi Vihar Phase 2, Moradabad, so planning sessions and
              reviews can happen in person.
            </p>

            <h3 className={h3Class}>Why Facebook Ads Work for Local Businesses</h3>

            <p>
              Facebook ads let you decide who sees your message. Instead of
              paying to reach everyone, you can focus on people by location, age
              group, interests and behaviour. This is especially useful for local
              businesses.
            </p>

            <LabelList items={whyWork} />

            <p>
              Facebook ads are not magic, and results depend on your offer,
              creative, website and competition. A good agency tells you honestly
              what to expect and measures it carefully.
            </p>

            <h3 className={h3Class}>Our Facebook Ads Services</h3>

            <p>
              Facebook advertising sits alongside our other services, including
              SEO, social media, content, web development and UI/UX design. That
              means your ads can lead to a page that is built to convert.
            </p>

            {serviceBlocks.map((block) => (
              <div key={block.title} className="space-y-3">
                <h4 className={h4Class}>{block.title}</h4>
                <p>{block.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>Facebook Ads Ideas for Moradabad Industries</h3>

            <LabelList items={industries} />

            <h3 className={h3Class}>Our Facebook Ads Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>What Makes a Facebook Ad Perform Well</h3>

            <LabelList items={performance} />

            <h3 className={h3Class}>What Affects the Cost of Facebook Ads</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <LabelList items={costFactors} />

            <p>
              Starting with a modest test budget and increasing it once you see
              what works is usually safer than spending heavily from day one.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech for Facebook Ads</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Facebook Ads Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Facebook Ads Campaign in Moradabad</h3>

            <p>
              Tell us about your business, your customers and what you want more
              of, whether that is calls, messages, bookings or orders. We will
              suggest a practical campaign to start with.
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
              currentSlug="/moradabad/facebook-ads-agency-in-moradabad"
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