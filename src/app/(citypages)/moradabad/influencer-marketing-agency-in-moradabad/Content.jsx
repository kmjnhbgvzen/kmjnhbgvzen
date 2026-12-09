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
  { label: "Trust transfers.", text: "A familiar face recommending your business can feel more believable than a plain advertisement." },
  { label: "Local reach.", text: "Creators who live in or near Moradabad speak directly to people who can actually visit you." },
  { label: "Fresh content.", text: "Creator videos and photos give you new material for your own Instagram, Facebook and website." },
  { label: "Focused audiences.", text: "You can choose creators whose followers match your customers, such as families, students, brides or business owners." },
  { label: "Flexible budgets.", text: "Campaigns can range from a single collaboration to a series with several creators." },
];

const serviceBlocks = [
  { title: "Campaign Strategy", text: "We define your goal, such as awareness, store visits, enquiries, bookings or launches. We choose the platforms, the type of creators, the content formats and the timeline that fit your goal and budget." },
  { title: "Creator Research and Shortlisting", text: "We look for creators whose audience, content style and values match your business. We check the quality of their engagement, the relevance of their followers and the tone of their past collaborations, not only their follower count." },
  { title: "Outreach and Coordination", text: "We help prepare the first message, share your offer and coordinate timelines, so collaborations do not stall in long message threads." },
  { title: "Creative Brief", text: "A good brief explains your brand, your key message, what must be mentioned, what to avoid and what action viewers should take. It leaves room for the creator to use their own voice, because audiences notice scripted-sounding content." },
  { title: "Content Review and Approval", text: "We help review drafts for accuracy, brand fit and compliance before they go live." },
  { title: "Paid Partnership Disclosure and Compliance", text: "Sponsored content should be clearly labelled. India has advertising and consumer protection guidelines that cover influencer disclosure, and we guide campaigns to follow current rules. We recommend checking the latest guidance from the Advertising Standards Council of India and relevant authorities when you plan a campaign." },
  { title: "Amplification with Ads", text: "When a creator post performs well, it can be promoted as an ad, with the permission of the creator, to reach more of the right people." },
  { title: "Tracking and Reporting", text: "We track reach, views, engagement, link clicks, messages and enquiries where possible, using simple methods such as dedicated links, offer codes or a short question at the counter, such as \u201CHow did you hear about us?\u201D You receive a clear report after each campaign." },
];

const industries = [
  { label: "Food, bakeries and restaurants:", text: "creator visits, menu reviews and tasting reels that bring people through the door. Our bakery client described their website as inviting and easy for ordering, and a creator campaign can drive more visitors to such a page." },
  { label: "Retail, fashion and handicrafts:", text: "product try-ons, unboxings, gift ideas and festival collections that show your range in a natural setting." },
  { label: "Weddings, events and interiors:", text: "creators who cover celebrations and home styling can showcase your work to the right audience. Our wedding decor and interior design clients both use visual websites to present their projects." },
  { label: "Healthcare:", text: "doctor-led awareness videos and patient education content, with careful ethics, patient privacy and respect for medical advertising rules. We avoid exaggerated claims and do not use patient testimonials without permission. Our hospital client reported a steady rise in patient enquiries through Google and social media after our marketing work." },
  { label: "Education and training:", text: "student life, campus tours and course introduction content from credible voices. A shooting institute client told us that targeted ads helped their grand opening and continue to bring student enquiries." },
  { label: "Real estate and building materials:", text: "project walkthroughs and site visit content that builds buyer confidence. A real estate client said our campaigns generated quality leads and raised footfall at the site." },
  { label: "Hospitality and travel:", text: "stay experiences, event weekends and seasonal packages. A resort client noted a boost in bookings during peak seasons." },
  { label: "Startups and new launches:", text: "early creator collaborations that create awareness and honest feedback on a new product." },
];

const creatorChecks = [
  { label: "Audience fit:", text: "do their followers match your customers in location, age and interests?" },
  { label: "Engagement quality:", text: "real comments and genuine interaction matter more than a large number." },
  { label: "Content quality:", text: "is their work clear, original and consistent?" },
  { label: "Credibility:", text: "do they recommend only things they believe in, or promote everything?" },
  { label: "Past collaborations:", text: "do earlier sponsored posts look natural and well received?" },
  { label: "Professionalism:", text: "do they reply on time, follow briefs and respect deadlines?" },
  { label: "Values and tone:", text: "will their voice match your brand?" },
];

const process = [
  { label: "Discovery.", text: "We learn about your business, customers, offers and goals." },
  { label: "Strategy.", text: "We decide the platform, content type, timeline and budget range." },
  { label: "Creator shortlist.", text: "We prepare a list of suitable creators for your approval." },
  { label: "Brief and agreement.", text: "We write the brief and confirm deliverables, dates, usage rights and disclosure in writing." },
  { label: "Content creation.", text: "Creators produce content and we review drafts with you." },
  { label: "Publishing and promotion.", text: "Content goes live, and we promote strong posts where it makes sense." },
  { label: "Measure and learn.", text: "You receive a report, and we use what we learn to improve the next campaign." },
];

const agreementItems = [
  "The deliverables, such as number of posts, Reels and Stories",
  "Publishing dates and approval steps",
  "Payment terms, whether fee, free product or visit",
  "Clear paid partnership disclosure",
  "How long the content stays live",
  "Whether you can reuse the content on your own channels or in ads",
  "What happens if the content is delayed or does not meet the brief",
];

const costFactors = [
  "The number of creators and the size of their audiences",
  "The type and number of content pieces",
  "Usage rights, if you want to reuse the content in ads",
  "Products, meals or services offered to creators",
  "Agency coordination, creative briefs and reporting",
  "Any paid promotion you add on top",
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Influencers inside a wider plan:", text: "we also build websites and landing pages and run search and social campaigns, so the attention creators generate has somewhere useful to go." },
  { label: "A Moradabad team:", text: "we understand local audiences, festivals and buying habits." },
  { label: "Honest practices:", text: "we do not buy followers, fake engagement or promise viral results." },
  { label: "Clear reporting:", text: "we measure enquiries and customer actions, not only likes." },
];

const mistakes = [
  "Choosing creators only by follower count",
  "Running a campaign with no clear goal or offer",
  "Giving creators a strict script that sounds unnatural",
  "Skipping a written agreement",
  "Ignoring paid partnership disclosure",
  "Having no website or landing page ready for the traffic",
  "Not tracking how customers found you",
  "Working with creators who promote everything without honesty",
];

const faqs = [
  { q: "What does an influencer marketing agency do?", a: "It plans campaigns, shortlists creators, writes briefs, coordinates content, ensures proper disclosure and reports results." },
  { q: "Is influencer marketing good for small businesses?", a: "Yes. Local and micro-influencers can bring trust and visibility at a manageable budget." },
  { q: "Which platforms work best?", a: "Instagram suits many local businesses. Facebook and YouTube also work, depending on your customers." },
  { q: "How do you choose the right influencer?", a: "We check audience fit, engagement quality, content style, credibility and past collaborations, not just follower count." },
  { q: "Can you guarantee sales or followers?", a: "No. We focus on real audiences, enquiries and customer actions, and we do not promise guaranteed numbers." },
  { q: "Do you buy followers or fake engagement?", a: "No. Fake engagement harms your reputation and wastes your budget." },
  { q: "How much does influencer marketing cost?", a: "Cost depends on creators, content and usage rights. Share your goals for a clear proposal." },
  { q: "Are influencer posts required to be labelled?", a: "Yes. Paid partnerships should be clearly disclosed, and we guide campaigns to follow current Indian guidelines." },
  { q: "How do you measure results?", a: "We track reach, engagement, link clicks, messages and enquiries, using dedicated links, offer codes and simple customer questions." },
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
              Influencer Marketing Agency in Moradabad
            </h2>

            <p>
              People trust people more than they trust ads. When someone they
              follow visits a restaurant, tries a product or recommends a clinic,
              their audience pays attention. That is the power of influencer
              marketing, and it is growing fast in local markets like Moradabad,
              where recommendations from known faces carry real weight.
            </p>

            <p>
              Zentrix Infotech helps Moradabad businesses plan and run influencer
              marketing as part of our digital marketing services. We focus on
              the parts that make a campaign work: a clear goal, the right
              creators for your audience, a simple brief, honest content, proper
              tracking and a plan to use the results. Our office is at 12/11,
              Buddhi Vihar Phase 2, Moradabad, so you can plan your campaign with
              us in person.
            </p>

            <h3 className={h3Class}>What Is Influencer Marketing?</h3>

            <p>
              Influencer marketing means working with creators who have built an
              audience on platforms such as Instagram, YouTube or Facebook, so
              they can introduce your business to people who already trust them.
              The creator might review a product, visit your store, share a
              customer experience, join an event or create a short video about
              your service.
            </p>

            <p>
              Influencers are not only celebrities. In a city like Moradabad, the
              most useful creators are often local and micro-influencers: food
              bloggers, lifestyle creators, fashion and wedding content creators,
              parenting pages, fitness coaches, local community pages and niche
              experts. Their audiences are smaller but closer, and they often
              respond more naturally to local recommendations.
            </p>

            <h3 className={h3Class}>
              Why Influencer Marketing Can Work for Moradabad Businesses
            </h3>

            <LabelList items={whyWork} />

            <p>
              Influencer marketing does not suit every business or every goal. A
              good agency will tell you honestly when search, ads or a better
              website should come first.
            </p>

            <h3 className={h3Class}>Our Influencer Marketing Services</h3>

            <p>
              Influencer marketing sits alongside our social media, content, paid
              ads and web services at Zentrix Infotech. Our homepage lists
              digital marketing as a core service, and we use influencer
              collaborations as one tool within a wider plan. We are open about
              the scope of each project, including how creators are found and who
              handles outreach, so you know exactly what to expect.
            </p>

            {serviceBlocks.map((block) => (
              <div key={block.title} className="space-y-3">
                <h4 className={h4Class}>{block.title}</h4>
                <p>{block.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>Influencer Marketing Ideas by Industry</h3>

            <LabelList items={industries} />

            <h3 className={h3Class}>Choosing the Right Creator</h3>

            <p>
              The biggest mistake in influencer marketing is choosing by follower
              count alone. Check these points instead.
            </p>

            <LabelList items={creatorChecks} />

            <h3 className={h3Class}>Our Influencer Campaign Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>What to Put in an Influencer Agreement</h3>

            <p>
              A short written agreement protects both sides. It should cover:
            </p>

            <PlainList items={agreementItems} />

            <h3 className={h3Class}>What Affects the Cost of Influencer Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Starting with a small pilot, reviewing the results and then scaling
              up is usually safer than committing to a large campaign at once.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Influencer Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Influencer Campaign in Moradabad</h3>

            <p>
              Tell us about your business, your customers and what you want a
              campaign to achieve. We will suggest a practical pilot campaign to
              begin.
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
              currentSlug="/moradabad/influencer-marketing-agency-in-moradabad"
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