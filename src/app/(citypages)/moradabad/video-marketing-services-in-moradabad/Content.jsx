import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const whyVideo = [
  { label: "It builds trust faster.", text: "Seeing your team, workshop, products or clinic makes a business feel real and reliable." },
  { label: "It explains quickly.", text: "A 30-second clip can show how a product works or what a service involves." },
  { label: "It suits phones.", text: "Most people watch on mobile, and short vertical videos fit the way they scroll." },
  { label: "It travels well.", text: "Videos can be used on Instagram, Facebook, YouTube, your website, WhatsApp and ads." },
  { label: "It supports every stage.", text: "Video can attract new people, help them compare options and encourage them to act." },
];

const serviceBlocks = [
  { title: "Video Marketing Strategy", text: "We decide which videos your business needs, who they are for, where they will appear and how success will be measured. A short plan prevents random videos that nobody watches." },
  { title: "Scripts and Storyboards", text: "A strong video starts with a strong first few seconds and a clear message. We write simple scripts, hooks and shot lists, in English, Hindi or Hinglish, depending on your audience." },
  { title: "Short-Form Video for Social Media", text: "We plan Reels, Shorts and Stories for platforms such as Instagram, Facebook and YouTube. This covers ideas, captions, cover images, posting schedules and consistent branding." },
  { title: "Video Ads", text: "Video ads can reach people beyond your followers. We set up targeting, creatives, budgets and tracking for campaigns on Facebook, Instagram and YouTube, depending on your goal." },
  { title: "Video for Your Website and Landing Pages", text: "We place videos where they help people decide, such as product pages, service pages, testimonials and campaign landing pages, while keeping pages fast and easy to use on mobile." },
  { title: "Video SEO", text: "Titles, descriptions, thumbnails and page context help your videos appear in search. We optimise these elements so your content can be found by people searching for what you offer." },
  { title: "Reporting and Improvement", text: "We track views, watch time, engagement, clicks, messages and enquiries, then explain what is working and what to change next." },
];

const videoTypes = [
  { label: "Introduction video:", text: "who you are, what you do and why customers choose you" },
  { label: "Product or service demonstration:", text: "how it works and what makes it useful" },
  { label: "Customer testimonial:", text: "a real client sharing their experience, with their permission" },
  { label: "Behind-the-scenes clip:", text: "your workshop, kitchen, clinic, classroom or packing process" },
  { label: "How-to and tips video:", text: "answers to questions customers ask again and again" },
  { label: "Offer or launch video:", text: "a short announcement for a new product, event or discount" },
  { label: "Walkthrough video:", text: "a tour of your store, showroom, hospital facility or project site" },
  { label: "FAQ video:", text: "short answers to the top questions customers ask before buying" },
];

const industries = [
  { label: "Exporters and handicraft businesses:", text: "show product details, craftsmanship, packaging and shipping steps to build confidence in overseas and domestic buyers." },
  { label: "Healthcare:", text: "share doctor introductions, simple health tips and facility walkthroughs, with careful, ethical messaging and respect for patient privacy. Our hospital client reported a consistent rise in patient enquiries through Google and social media after our marketing efforts." },
  { label: "Retail and local shops:", text: "show new arrivals, offers and store experiences. A pharmacy client told us people now discover them through search and social ads, with orders and footfall growing steadily." },
  { label: "Real estate and construction:", text: "use site walkthroughs, project updates and amenity highlights to attract buyers. A real estate client said our campaigns generated quality leads and raised footfall at the site." },
  { label: "Education and training:", text: "share campus tours, student activities, course introductions and event highlights. A shooting institute client reported that targeted ads helped their grand opening and continue to bring student enquiries." },
  { label: "Hospitality and events:", text: "use short clips of rooms, food, decor and celebrations to attract bookings. A resort client noted a boost in bookings during peak seasons." },
  { label: "Interior design and lifestyle brands:", text: "let project reveals and before-and-after stories show your quality." },
  { label: "Franchise and expanding brands:", text: "use store opening and owner story videos to build awareness and attract franchise enquiries." },
];

const process = [
  { label: "Discovery.", text: "We learn about your business, customers, offers and goals." },
  { label: "Strategy.", text: "We choose the video types, platforms, posting rhythm and budget priorities." },
  { label: "Scripts and planning.", text: "We write scripts and shot lists you can approve before anything is filmed." },
  { label: "Production plan.", text: "We confirm who films and edits, and we guide you on simple shooting tips if you are filming in-house." },
  { label: "Publishing.", text: "We prepare titles, captions, thumbnails and posting schedules for each platform." },
  { label: "Promotion.", text: "We use organic posting and, where it makes sense, paid video ads to reach more of the right people." },
  { label: "Measure and improve.", text: "You get clear reports, and we adjust topics, hooks and audiences based on real data." },
];

const filmingTips = [
  "Film in good natural light and avoid shaky hands",
  "Use a clean, uncluttered background",
  "Keep audio clear, because bad sound drives viewers away faster than bad video",
  "Hold the phone vertically for Reels, Shorts and Stories",
  "Make the first three seconds interesting with a question, result or striking visual",
  "Keep most short videos brief and focused on one idea",
  "End with a simple call to action, such as call, message or visit",
];

const distribution = [
  "Instagram Reels and Stories",
  "Facebook posts and ads",
  "YouTube and YouTube Shorts",
  "Your website and landing pages",
  "WhatsApp messages to existing customers who have agreed to receive them",
  "Google Business Profile, where videos are supported",
];

const costFactors = [
  "The number of videos you need each month",
  "Whether filming and editing are done by you, by a production partner or both",
  "Script, design, caption and thumbnail work",
  "Whether you run paid video ads, since ad spend is paid to the platform and is separate from service fees",
  "The platforms you want to publish on",
  "Reporting needs and the number of campaigns",
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Video connected to your wider marketing:", text: "we also build websites, run social campaigns and manage ads, so your videos have somewhere useful to lead." },
  { label: "A Moradabad team:", text: "we understand local audiences, seasons and buying habits." },
  { label: "Clear reporting:", text: "we track enquiries and customer actions, not only views." },
  { label: "Honest approach:", text: "we do not promise views, followers or viral results, and we do not use fake engagement." },
];

const mistakes = [
  "Making videos without a goal or audience",
  "Starting with long introductions instead of a strong hook",
  "Poor audio and shaky footage",
  "Posting once and disappearing",
  "Forgetting a call to action",
  "Not adding captions, which many people need when watching without sound",
  "Measuring views instead of enquiries and customer actions",
  "Using customers in videos without their permission",
];

const faqs = [
  { q: "What are video marketing services?", a: "They include planning, scripting, publishing, promoting and measuring videos so they help you attract customers and get enquiries." },
  { q: "Is video marketing useful for small businesses?", a: "Yes. Simple, honest videos build trust and can work well even without a large budget." },
  { q: "Do you shoot and edit videos?", a: "We plan the strategy, scripts and publishing. We confirm shooting and editing arrangements at the start of each project." },
  { q: "Which platforms should I use?", a: "It depends on your customers. Instagram, Facebook, YouTube and your website suit many local businesses." },
  { q: "Do you run video ads?", a: "Yes. We set up targeting, creatives, budgets and tracking for video campaigns." },
  { q: "Can you guarantee views or followers?", a: "No. We focus on real audiences, enquiries and customer actions, not guaranteed numbers." },
  { q: "How long should a business video be?", a: "Most social videos work best when short and focused on one idea. Explainer videos on your website can be longer." },
  { q: "How much does video marketing cost?", a: "Cost depends on video volume, production needs and ad spend. Share your goals for a clear proposal." },
  { q: "How will I know it is working?", a: "You receive regular reports on views, watch time, clicks, messages and enquiries." },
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
              Video Marketing Services in Moradabad
            </h2>

            <p>
              People watch before they read. A short video can show a product in
              use, introduce a doctor, tour a showroom or answer a common
              question in less time than it takes to scan a paragraph. For
              businesses in Moradabad, video is one of the quickest ways to build
              trust and turn interest into enquiries.
            </p>

            <p>
              Zentrix Infotech helps Moradabad businesses plan and run video
              marketing as part of our digital marketing services. We work on the
              strategy, scripts, short-form content, video ads, website placement
              and reporting that make video earn its place in your marketing. Our
              office is at 12/11, Buddhi Vihar Phase 2, Moradabad, so you can
              plan your video campaigns with us in person.
            </p>

            <h3 className={h3Class}>Why Video Marketing Works</h3>

            <p>
              Video is effective because it does things text and photos cannot do
              alone.
            </p>

            <LabelList items={whyVideo} />

            <p>
              Video is not magic. It needs a clear message, a purpose and a place
              to send viewers next. That is where planning makes the difference.
            </p>

            <h3 className={h3Class}>Our Video Marketing Services</h3>

            <p>
              Video marketing is part of Zentrix Infotech&apos;s wider digital
              marketing, social media and web services. Our focus is on making
              video work as a marketing tool, so every clip has a goal and a next
              step. If a project needs professional shooting or editing, we will
              confirm the scope and who handles it at the start, so there are no
              surprises.
            </p>

            {serviceBlocks.map((block) => (
              <div key={block.title} className="space-y-3">
                <h4 className={h4Class}>{block.title}</h4>
                <p>{block.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>Video Types That Work for Local Businesses</h3>

            <p>
              You do not need a film crew to start. A clear message and honest
              presentation matter more than expensive equipment. Common formats
              include:
            </p>

            <LabelList items={videoTypes} />

            <h3 className={h3Class}>Video Ideas for Moradabad Industries</h3>

            <LabelList items={industries} />

            <h3 className={h3Class}>Our Video Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>Simple Tips to Film Better Videos</h3>

            <p>Even basic phone videos can look professional with a few habits.</p>

            <PlainList items={filmingTips} />

            <h3 className={h3Class}>Where Your Videos Should Go</h3>

            <p>
              A video that sits unseen on a phone does nothing. A good
              distribution plan places videos where your customers already are:
            </p>

            <PlainList items={distribution} />

            <h3 className={h3Class}>What Affects the Cost of Video Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Starting with a few well-planned videos and building from there
              usually works better than a large batch of videos made without a
              strategy.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Video Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Video Marketing in Moradabad</h3>

            <p>
              Tell us about your business, your customers and what you want your
              videos to achieve. We will suggest a practical first set of videos
              and a plan to promote them.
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
              currentSlug="/moradabad/video-marketing-services-in-moradabad"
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