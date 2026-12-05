import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const platforms = [
  { label: "Instagram:", text: "Strong for visual businesses such as interiors, wedding and event services, fashion, food, handicrafts, coaching institutes and clinics. Photos, reels and stories work well." },
  { label: "Facebook:", text: "Useful for reaching local families, community groups and older audiences, and for running detailed local ad campaigns." },
  { label: "LinkedIn:", text: "Best for exporters, manufacturers, service companies and professionals who want to reach business buyers and partners." },
  { label: "YouTube and short video:", text: "Helpful for explaining products, showing processes and answering common questions in a friendly way." },
  { label: "WhatsApp:", text: "Not a feed, but a powerful tool for quick conversations, catalogues and follow-up after someone shows interest." },
];

const pillars = [
  { label: "Show your work.", text: "Photos, videos and stories of projects, products, places and results prove quality better than words." },
  { label: "Teach something helpful.", text: "Short tips, answers to common questions and simple guides position you as a trusted expert." },
  { label: "Share customer voices.", text: "With permission, feedback, reviews and success stories build confidence." },
  { label: "Go behind the scenes.", text: "Your team, process and daily work make your brand feel human and honest." },
  { label: "Make a clear offer.", text: "Seasonal offers, launches and booking reminders turn attention into action." },
];

const services = [
  { label: "Social media strategy:", text: "Goals, audience, platform choice, tone of voice and a content direction." },
  { label: "Content calendar:", text: "A monthly plan so posting is steady and timed with festivals, seasons and your own offers." },
  { label: "Creative design:", text: "Posts, carousels, banners and story templates that follow your brand style." },
  { label: "Video and reels:", text: "Short, simple videos built for mobile viewing." },
  { label: "Copywriting:", text: "Clear captions and calls to action that sound natural to your customers." },
  { label: "Paid social campaigns:", text: "Targeted ads on Instagram and Facebook to reach people likely to enquire." },
  { label: "Community management:", text: "Replies to comments and messages so no enquiry is left waiting." },
  { label: "Reporting:", text: "Plain-language results focused on enquiries, not only likes." },
];

const weeks = [
  { label: "Week 1: Introduce.", text: "Post who you are, what you offer and a short team or workplace story. Add a clear contact post with call and WhatsApp details." },
  { label: "Week 2: Prove.", text: "Share project photos, customer feedback and a short video of your work." },
  { label: "Week 3: Help.", text: "Publish useful tips, a common question answered and a comparison that helps people decide." },
  { label: "Week 4: Invite.", text: "Share an offer, event or booking reminder, and run a small ad to reach new people in your area." },
];

const industries = [
  { label: "Exporters and manufacturers:", text: "Professional LinkedIn presence, product showcases and process videos that build trust with buyers." },
  { label: "Hospitals and clinics:", text: "Educational content, doctor introductions and health awareness posts, always accurate, respectful and mindful of patient privacy." },
  { label: "Real estate and builders:", text: "Project walkthroughs, progress updates and lead campaigns." },
  { label: "Retail and dealers:", text: "Offers, new arrivals, festival promotions and local ads." },
  { label: "Schools and coaching institutes:", text: "Admission campaigns, student achievements and event coverage." },
  { label: "Hospitality and events:", text: "Visual stories, guest experiences and booking-focused campaigns." },
];

const mistakes = [
  "Posting without a goal or call to action",
  "Using low-quality images or copied content",
  "Buying fake followers",
  "Ignoring comments and messages",
  "Changing style with every post",
  "Boosting posts without a clear audience or landing page",
  "Judging success only by likes",
];

const chooseChecks = [
  "Ask to see real pages and campaigns the agency manages.",
  "Check that it asks about your goals before offering packages.",
  "Look for clear monthly reports.",
  "Make sure you own your accounts and content.",
  "Avoid anyone who promises thousands of followers overnight.",
  "Prefer a team that can also improve your website and ads.",
];

const faqs = [
  { q: "What does a social media marketing agency do?", a: "It plans content, designs creatives, runs ads, manages comments and reports results on your social platforms." },
  { q: "Which platforms should my business use?", a: "It depends on your customers. Instagram and Facebook suit most local businesses, and LinkedIn suits business buyers." },
  { q: "Do you create the posts and videos?", a: "Yes. We handle design, captions and short videos, and share them with you for approval." },
  { q: "Will social media bring me customers?", a: "It can bring enquiries when content and ads are planned well. We track calls and messages to show results." },
  { q: "How much does social media marketing cost?", a: "Cost depends on platforms, posting volume, video needs and ad budget. Share your needs and we will send a proposal." },
  { q: "Do you guarantee followers or sales?", a: "No. We promise honest work, clear tracking and steady improvement, not fixed numbers." },
  { q: "Can you run Facebook and Instagram ads?", a: "Yes. We plan, run and optimise targeted campaigns with a clear goal and budget." },
  { q: "Do I keep ownership of my accounts?", a: "Yes. Your accounts and content should stay with you, and we work with the access you provide." },
  { q: "How do I get started?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 to book a discovery call." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Social Media Marketing Agency in Moradabad: Content That Builds
              Trust and Brings Enquiries
            </h1>

            <p>
              Social media is where your customers spend their free time. They
              scroll through reels, check business pages, read comments and
              message brands directly, often before they ever visit a website. A
              strong social media presence helps you stay visible, look
              trustworthy and start conversations with the right people. Zentrix
              Infotech is a social media marketing agency in Moradabad that
              turns posting into a plan. From our office in Buddhi Vihar Phase
              2, we have delivered 250+ projects for 270+ clients and hold a 4.7
              out of 5 rating. This page explains how we build social media
              systems that serve real business goals.
            </p>

            <h3 className={h3Class}>What Social Media Marketing Really Does</h3>

            <p>
              Many businesses post when they remember and hope for the best.
              Real social media marketing is different. It decides who you want
              to reach, what they care about, which platforms they use and what
              you want them to do next, whether that is calling, messaging,
              visiting or buying.
            </p>

            <p>
              Done well, social media builds recognition, proves your quality
              through real work and reviews, and gives people an easy way to
              reach you. It also supports your other marketing, because people
              who see you on social media often search for you on Google
              afterwards.
            </p>

            <h3 className={h3Class}>Which Platforms Suit Which Business</h3>

            <p>
              Not every platform fits every business. We help you choose where
              to be.
            </p>

            <ul className={ulClass}>
              {platforms.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              We usually recommend focusing on two or three platforms and doing
              them well, instead of spreading effort thin across all of them.
            </p>

            <h3 className={h3Class}>Five Content Pillars We Build Around</h3>

            <p>
              A strong content plan balances different kinds of posts, so your
              page feels useful and not repetitive.
            </p>

            <ol className={olClass}>
              {pillars.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <p>
              Each post should have a purpose, and each pillar should appear
              regularly.
            </p>

            <h3 className={h3Class}>Our Social Media Marketing Services</h3>

            <ul className={ulClass}>
              {services.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>A Sample 30-Day Content Plan</h3>

            <p>Here is how a month might look for a local business.</p>

            <ul className={ulClass}>
              {weeks.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              We then review results, keep what performed well and improve the
              rest for the next month. Plans differ by business, and we adjust
              for seasons such as wedding periods, festivals and admission time.
            </p>

            <h3 className={h3Class}>Paid Social Media Advertising</h3>

            <p>
              Organic posts build trust, but paid campaigns help you reach more
              of the right people faster. On Instagram and Facebook, we can
              target by location, age group, interests and behaviour, and
              retarget people who have already visited your website or page.
            </p>

            <p>
              We set a clear goal for each campaign, such as messages, calls,
              website visits or lead forms. We test different creatives and
              messages, watch the cost per result and move budget toward what
              works. Landing pages and WhatsApp links are prepared in advance so
              interested people do not drop off.
            </p>

            <h3 className={h3Class}>Community Management</h3>

            <p>
              Social media is a two-way conversation. A fast, polite reply to a
              comment or message can win a customer. A missed one can lose them.
              Our community management covers replying to questions, guiding
              people to the right next step and flagging serious complaints to
              you quickly so they can be handled with care.
            </p>

            <h3 className={h3Class}>Social Media for Different Businesses</h3>

            <ul className={ulClass}>
              {industries.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>How We Measure Results</h3>

            <p>
              We track reach, engagement and follower growth, but we pay closest
              attention to business results: messages, calls, form fills,
              website visits from social media and cost per lead. Monthly
              reports explain what was done, what worked and what we will
              change. We do not promise fixed follower numbers or sales, because
              audiences and competition differ. We do promise honest tracking
              and regular improvement.
            </p>

            <h3 className={h3Class}>Common Social Media Mistakes</h3>

            <ul className={ulClass}>
              {mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our clients have shared practical results from their campaigns.
              Hawk Eye Shooting Institute said its grand opening succeeded
              thanks to targeted ads, and that it now receives steady student
              enquiries through Instagram and Google. Ahlawat Pharmacy said
              people now find it through search and social ads, with orders and
              footfall growing steadily. Jai Balaji Bath and Tiles shared that
              campaigns helped it reach new builders and dealers, with a steady
              flow of enquiries through social media and search. Kairvi Fort
              Resort noted a boost in bookings during peak seasons, and Park
              Square said its campaigns attracted quality property leads.
            </p>

            <h3 className={h3Class}>
              How to Choose a Social Media Marketing Agency in Moradabad
            </h3>

            <ul className={ulClass}>
              {chooseChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Our Social Media Team</h3>

            <p>
              Ready to make your social pages work harder? Visit us at 12/11,
              Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001, call{" "}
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
              . You can also find us on Facebook, LinkedIn and Instagram. Tell
              us your goal, and we will suggest your first step.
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
              currentSlug="/social-media-marketing-agency-in-moradabad"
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