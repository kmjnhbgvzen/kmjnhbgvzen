import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const companyTypes = [
  { title: "1. Individual freelancers", text: "A freelancer is usually one skilled person handling a small task, such as a simple website or a design job. Freelancers can be affordable and quick for small, clear work. The risk is dependence on one person. If that person is busy, unwell or moves on, your project and your access may be left hanging." },
  { title: "2. Small local studios", text: "These are teams of two to ten people who handle websites, social media or basic software. They often give personal attention and understand the local market. Their range of skills may be limited, so larger or more technical projects can stretch them." },
  { title: "3. Full-service digital and software companies", text: "These companies combine web development, software, mobile apps, design, cloud and marketing in one team. They suit businesses that want one partner from idea to launch and beyond. Zentrix Infotech belongs to this group." },
  { title: "4. Large national or international IT firms", text: "Big firms bring wide experience and formal processes. They are usually best for large enterprise programmes. For small and mid-sized businesses, their minimum project size, pace and communication style can feel heavy." },
  { title: "5. In-house IT team", text: "Some companies hire their own developers. This gives close control, but it needs steady salaries, management and ongoing training. Many owners find that a trusted outside partner delivers more for the same money until their needs become very large." },
];

const commonServices = [
  { label: "Web development:", text: "Business websites, e-commerce stores and web applications." },
  { label: "UI/UX design:", text: "Screens and journeys that are simple to use." },
  { label: "Software development:", text: "Custom tools for billing, orders, inventory, records and reporting." },
  { label: "Mobile app development:", text: "Android and iOS apps, native or cross-platform." },
  { label: "Cloud solutions:", text: "Hosting, deployment, backups and scalable setups." },
  { label: "Digital marketing:", text: "SEO, social media, paid ads and content." },
];

const comparePoints = [
  { label: "Relevant experience:", text: "Have they built something similar to what you need?" },
  { label: "Range of services:", text: "Can they handle design, development and marketing, or will you need several vendors?" },
  { label: "Team depth:", text: "Is there a team behind the project, or one person?" },
  { label: "Communication:", text: "Do they explain things in plain language and respond on time?" },
  { label: "Process:", text: "Is there a clear path from discovery to launch?" },
  { label: "Written scope:", text: "Are features, timeline and responsibilities documented?" },
  { label: "Ownership:", text: "Will you own the code, design files, domain and data?" },
  { label: "Security care:", text: "Do they plan for access control, backups and safe updates?" },
  { label: "Support after launch:", text: "Who fixes issues and adds features later?" },
  { label: "Proof:", text: "Can they show real projects and client feedback?" },
];

const whichType = [
  { label: "A new shop that needs a simple online page:", text: "A freelancer or small studio may be enough." },
  { label: "A growing business that needs a website plus marketing:", text: "A full-service company avoids the confusion of managing separate vendors." },
  { label: "A company that needs custom software or an app:", text: "Look for a team with design, development and testing skills, not only a single developer." },
  { label: "A large enterprise with complex systems and strict processes:", text: "A national firm may be worth considering." },
  { label: "A business with steady daily IT needs:", text: "A long-term partner who knows your systems usually works better than hiring a new person for each task." },
];

const shortlistDays = [
  { label: "Day 1: Define your need.", text: "Write down the problem, the must-have features and your timeline in one page." },
  { label: "Day 2: Build a list of three to five companies.", text: "Include different types if you are unsure which suits you best." },
  { label: "Day 3: Review their work.", text: "Open their websites, portfolios and client feedback. Check whether the examples match your needs." },
  { label: "Day 4 and 5: Hold short calls.", text: "Share the same brief with each company and note how well they listen and what questions they ask." },
  { label: "Day 6: Compare written proposals.", text: "Look at scope, timeline, ownership and support, not only the price." },
  { label: "Day 7: Decide or start a small pilot.", text: "If you are unsure, begin with a limited first phase before committing to a large project." },
];

const firstCallQuestions = [
  "Which of your past projects is closest to mine?",
  "Who will work on my project, and who will be my main contact?",
  "How often will you share progress?",
  "What do you need from me, and by when?",
  "Who owns the code, data and accounts after the project ends?",
  "What support is available after launch?",
  "How do you handle changes during the project?",
];

const redFlags = [
  "Promises of fixed rankings, instant sales or unrealistic delivery speed",
  "Refusing to show real work or client references",
  "A quote with no written scope",
  "No clarity on who owns the website, code or hosting",
  "Pressure to pay everything in advance",
  "No plan for support after launch",
  "Copy-paste proposals that ignore your business",
];

const faqs = [
  { q: "What do IT service companies in Moradabad do?", a: "They build and support websites, software, apps, cloud systems and digital marketing for businesses." },
  { q: "Which type of IT company is best for a small business?", a: "It depends on your need. Simple tasks suit a freelancer, while growing businesses often prefer a full-service team." },
  { q: "What services does Zentrix Infotech offer?", a: "We offer web development, UI/UX design, software development, mobile apps, cloud solutions and digital marketing." },
  { q: "How do I compare IT companies?", a: "Compare experience, team, scope, ownership, support and proof of past work, not only price." },
  { q: "Should I choose a local company?", a: "A local company makes meetings easier and understands your market, but always check its work and references." },
  { q: "How much does an IT project cost?", a: "Cost depends on scope, features and support needs. Share your requirement and we will give a written estimate." },
  { q: "Do you work with clients outside Moradabad?", a: "Yes. We work through calls and online meetings, and we have offices in Moradabad and Ghaziabad." },
  { q: "Will I own my website or software?", a: "Ownership should be agreed in writing before work begins. We discuss this during the proposal stage." },
  { q: "How do I start?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 with your requirement." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              IT Service Companies in Moradabad: Types, Comparison and How to
              Shortlist the Right Partner
            </h1>

            <p>
              Search for IT service companies in Moradabad and you will find
              many names: freelancers, small studios, full-service digital
              companies and larger firms from other cities. They all say they
              can help, yet their strengths are very different. Choosing the
              wrong type can mean missed deadlines, weak support and money spent
              twice. This guide explains the kinds of IT service companies
              available in Moradabad, what each does well, how to compare them
              and how to shortlist a partner in one week. It also shows where
              Zentrix Infotech fits. We are based in Buddhi Vihar Phase 2,
              Moradabad, and have delivered 250+ projects for 270+ clients with
              a 4.7 out of 5 rating.
            </p>

            <h3 className={h3Class}>
              Five Types of IT Service Companies You Will Meet
            </h3>

            {companyTypes.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>Services IT Companies Commonly Provide</h3>

            <p>
              Most IT service companies in Moradabad offer some mix of the
              following.
            </p>

            <ul className={ulClass}>
              {commonServices.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Zentrix Infotech offers all six under one roof. Our focus is on
              digital systems such as websites, software, apps, cloud and
              marketing. We do not claim to cover everything in IT, and we will
              tell you honestly if a need, such as physical device repair, lies
              outside our work.
            </p>

            <h3 className={h3Class}>
              Ten Points to Compare Before You Choose
            </h3>

            <p>Use the same ten points for every company on your list.</p>

            <ul className={ulClass}>
              {comparePoints.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Which Type of Company Suits Which Business</h3>

            <ul className={ulClass}>
              {whichType.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>A One-Week Shortlisting Method</h3>

            <ul className={ulClass}>
              {shortlistDays.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Questions to Ask on the First Call</h3>

            <ul className={ulClass}>
              {firstCallQuestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              A good company answers calmly and clearly. A weak one avoids
              details or changes the topic.
            </p>

            <h3 className={h3Class}>Red Flags to Avoid</h3>

            <ul className={ulClass}>
              {redFlags.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Where Zentrix Infotech Fits</h3>

            <p>
              We are a full-service company with offices in Moradabad and
              Ghaziabad. Our promise is practical: strategise, execute and grow.
              We combine strategy, creativity, technology and data so your
              website, software and marketing support each other.
            </p>

            <p>
              For businesses in Moradabad, this means you can meet our team
              locally, discuss ideas in person and work with one partner across
              web development, UI/UX design, software, mobile apps, cloud
              solutions and digital marketing. We also work with clients through
              calls and online meetings, so distance is never a barrier.
            </p>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our portfolio includes The Buyzaar Mart, a retail franchise
              platform with multi-category ordering and delivery management,
              KDEDU, an education platform, HerbsFox, PS Decor, Vasterior and
              Alluring Glimpses. Jigyasa Hospital shared that its website is
              clean, professional and makes appointment booking easy, with a
              steady rise in patient enquiries. Kdedu.in noted that students and
              faculty can easily find the resources they need. Southern Palate
              said customers find its spice e-commerce site easy to browse and
              order from.
            </p>

            <h3 className={h3Class}>Talk to Our Team</h3>

            <p>
              If you are comparing IT service companies in Moradabad, we are
              glad to be on your list. Visit 12/11, Buddhi Vihar Phase 2,
              Moradabad, Uttar Pradesh 244001, call{" "}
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
              . Share your brief, and we will suggest a clear first step.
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
              currentSlug="/it-service-companies-in-moradabad"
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