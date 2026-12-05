import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const services = [
  { label: "Marketing strategy:", text: "A clear plan based on your goals, audience, competitors and budget, so every rupee and every post has a purpose." },
  { label: "Search engine optimization:", text: "Local and website SEO that helps customers find you when they search for your products or services." },
  { label: "Social media marketing:", text: "Planned content, creative posts and community handling on platforms where your customers spend time." },
  { label: "Paid advertising:", text: "Targeted campaigns on Google and social platforms that reach people ready to enquire or buy." },
  { label: "Website and landing pages:", text: "Fast, mobile-friendly pages designed to turn visitors into leads." },
  { label: "Content marketing:", text: "Blogs, guides, product descriptions and short videos that answer customer questions and build trust." },
  { label: "Branding and graphic design:", text: "Logos, colours and creative material that make your business look consistent and memorable." },
  { label: "Reputation and local presence:", text: "Google Business Profile care, review requests and listing accuracy for stronger local visibility." },
  { label: "Analytics and reporting:", text: "Tracking of calls, forms and messages so you see which efforts actually bring enquiries." },
];

const steps = [
  { label: "Discovery and audit:", text: "We study your business, current website, social pages, search presence and past campaigns to find what works and what is missing." },
  { label: "Goals and strategy:", text: "Together we set practical goals, such as more calls, more store visits, more franchise leads or more online orders, and choose the channels that fit them." },
  { label: "Foundation setup:", text: "We fix the basics first, including website pages, tracking, Google Business Profile and brand material." },
  { label: "Launch and execution:", text: "Campaigns, content and SEO work begin on a planned calendar, with approvals so nothing goes live without your knowledge." },
  { label: "Tracking and learning:", text: "We watch real results, such as enquiries and cost per lead, and adjust messages, audiences and pages based on data." },
  { label: "Scaling:", text: "When something works, we put more effort behind it. When something does not, we change it quickly." },
];

const channels = [
  { label: "Want steady long-term enquiries?", text: "Invest in SEO, Google Business Profile and useful website content." },
  { label: "Need quick visibility for an offer or launch?", text: "Use paid ads on Google and social platforms, supported by a strong landing page." },
  { label: "Want to build trust and brand recall?", text: "Use consistent social media, short videos and customer stories." },
  { label: "Selling products online?", text: "Combine a well-built store, product search visibility and remarketing to people who visited but did not buy." },
  { label: "Serving other businesses or exporters?", text: "Focus on a professional website, product catalogue, enquiry forms and search visibility for buyers." },
];

const industries = [
  { label: "Exporters and handicraft businesses:", text: "Catalogue-style websites, buyer-focused SEO, enquiry and quotation forms, and professional presentation that builds confidence with overseas buyers." },
  { label: "Hospitals and clinics:", text: "Trust-led content, doctor and treatment pages, appointment-focused landing pages and local search visibility, always with care for patient privacy and honest messaging." },
  { label: "Real estate and builders:", text: "Lead campaigns for projects, site visit booking, walkthrough content and follow-up systems." },
  { label: "Retail, dealers and distributors:", text: "Local ads, Google Maps visibility, festival offers and ways to reach new dealers and builders." },
  { label: "Schools, colleges and coaching:", text: "Admission campaigns, parent-friendly content, event promotion and enquiry handling on Instagram and Google." },
  { label: "Hospitality and events:", text: "Booking-focused websites, seasonal campaigns, photo and video content, and review building." },
];

const agencyChecks = [
  "Ask for real examples and client references from similar businesses.",
  "Check that the agency asks about your goals before offering packages.",
  "Look for clear reporting, not just activity lists.",
  "Confirm that you own your accounts, ad data and website access.",
  "Be careful of anyone who guarantees first-page rankings or instant sales.",
  "Prefer a team that can also fix your website, so marketing is not held back.",
];

const faqs = [
  { q: "What does a marketing agency in Moradabad do?", a: "It plans and runs your promotion through SEO, social media, ads, content, branding and website support, then tracks the results." },
  { q: "Is a marketing agency worth it for a small business?", a: "Yes, if you want steady enquiries. An agency gives you expert help without the cost of a full in-house team." },
  { q: "Which marketing services do you offer?", a: "We offer strategy, SEO, social media, paid ads, websites, content, branding, local presence and reporting." },
  { q: "How much does marketing cost?", a: "Cost depends on your goals, channels, competition and ad budget. Share your needs and we will give a written proposal." },
  { q: "How soon can I see results?", a: "Ads can bring enquiries within weeks. SEO and brand building usually take longer, so we plan both short and long term." },
  { q: "Do you guarantee rankings or sales?", a: "No. Honest agencies cannot promise fixed rankings or sales. We promise clear tracking, regular reports and steady improvement." },
  { q: "Do you also build websites?", a: "Yes. We design and develop websites, apps and software, so your marketing and website work together." },
  { q: "Can I see reports of my campaigns?", a: "Yes. You receive simple reports on enquiries, costs and results, along with our next steps." },
  { q: "How do I get started?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 to book a free discovery call." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Marketing Agency in Moradabad: Strategy, Website and Growth Under
              One Roof
            </h1>

            <p>
              Every business in Moradabad wants the same thing: more of the
              right customers, more often. Yet many owners still depend on word
              of mouth, random posts and occasional ads that never connect into
              a plan. Zentrix Infotech is a marketing agency in Moradabad that
              joins strategy, creativity, technology and data so your marketing
              works as one system. From our office in Buddhi Vihar Phase 2, we
              have delivered 250+ projects for 270+ clients and hold a 4.7 out
              of 5 rating. Our motto is simple: strategise, execute, grow.
            </p>

            <h3 className={h3Class}>
              What a Marketing Agency Really Does for Your Business
            </h3>

            <p>
              A good marketing agency does more than post on social media. It
              helps you decide who your best customers are, where they look for
              you, what message earns their trust and how to turn attention into
              enquiries and sales.
            </p>

            <p>
              For a business in Moradabad, this often means three things. First,
              being easy to find when people search on Google or Maps. Second,
              looking credible and professional on your website and social
              pages. Third, having a steady process that turns interest into
              phone calls, WhatsApp messages and visits. An agency gives you the
              team, tools and experience to do all three without hiring a full
              department.
            </p>

            <h3 className={h3Class}>Marketing Services We Offer in Moradabad</h3>

            <ul className={ulClass}>
              {services.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Why We Start With Your Website</h3>

            <p>
              Most marketing money is wasted when the website is slow,
              confusing or hard to use on a phone. You can send thousands of
              visitors to a weak page and still get no enquiries.
            </p>

            <p>
              That is why we look at your website early. As a web development
              and software company as well as a marketing agency, we can improve
              speed, layout, forms and call buttons ourselves instead of waiting
              for another vendor. When your site is ready, every campaign works
              harder. This website-first approach is one reason many clients
              choose to keep design, development and marketing with a single
              team.
            </p>

            <h3 className={h3Class}>Our Marketing Process: Six Clear Steps</h3>

            <ol className={olClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>Which Channel Fits Which Goal</h3>

            <p>Not every channel suits every business. Here is a simple guide.</p>

            <ul className={ulClass}>
              {channels.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              We usually recommend a balanced mix, because each channel supports
              the others.
            </p>

            <h3 className={h3Class}>Marketing for Moradabad Industries</h3>

            <ul className={ulClass}>
              {industries.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>
              Reporting That Business Owners Can Understand
            </h3>

            <p>
              Marketing reports should not be a pile of confusing charts. We
              focus on numbers that matter to you: calls, form fills, WhatsApp
              enquiries, store visits where measurable, cost per lead and the
              sources that bring the best customers.
            </p>

            <p>
              You also receive plain-language notes on what we did, what we
              learned and what we plan next. This keeps you in control and helps
              you judge the value of the work. We do not promise fixed rankings
              or sales figures, because markets, competition and budgets
              differ. We do promise honest tracking and clear communication.
            </p>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our clients come from many sectors, and their feedback shows how
              marketing and websites work together. Kairvi Fort Resort shared
              that its new site looked elegant and functional, and that digital
              campaigns brought a noticeable boost in bookings during peak
              seasons. Jigyasa Hospital reported a consistent rise in patient
              enquiries through Google and social media. Ahlawat Pharmacy said
              its online presence grew from almost nothing to steady orders and
              footfall.
            </p>

            <p>
              Jai Balaji Bath and Tiles told us campaigns helped it reach new
              builders and dealers, while Park Square said its campaigns
              attracted quality property leads. The Buyzaar Mart shared that
              targeted campaigns brought quality franchise enquiries and
              stronger brand visibility across Delhi NCR. Our portfolio also
              includes websites for PS Decor, Vasterior, HerbsFox and KDEDU.
            </p>

            <h3 className={h3Class}>
              How to Choose a Marketing Agency in Moradabad
            </h3>

            <ul className={ulClass}>
              {agencyChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Our Marketing Team in Moradabad</h3>

            <p>
              If you are ready for a clear, measurable marketing plan, we are
              ready to help. Visit us at 12/11, Buddhi Vihar Phase 2,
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
              . Tell us your goal, and we will suggest the first practical step.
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
              currentSlug="/marketing-agency-moradabad"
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