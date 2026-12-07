import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const whatItIncludes = [
  "Your channel, the home for your videos, with a clear identity and description",
  "Videos that answer customer questions or show your work",
  "Shorts, the short vertical videos that reach new audiences",
  "Search optimization, so people find your videos through YouTube and Google",
  "Video advertising, to reach targeted audiences with paid campaigns",
  "Playlists, thumbnails and titles that make videos easy to find and click",
  "Links to your website, WhatsApp and contact details, so viewers can act",
];

const whyItWorks = [
  { label: "It builds trust quickly.", text: "Seeing a real person explain something, or seeing real work, is more convincing than text alone." },
  { label: "It answers questions at the moment of need.", text: "People search for how-to guides, comparisons, reviews and explanations." },
  { label: "It lasts.", text: "A useful video can keep bringing viewers for months or years, unlike a social post that fades in a day." },
  { label: "It supports every other channel.", text: "Videos can be embedded on your website, shared on WhatsApp and linked from social profiles." },
  { label: "It reaches different audiences.", text: "Some customers prefer watching to reading, especially on mobile." },
  { label: "It suits many local needs.", text: "Hindi, English and Hinglish content can all reach local viewers." },
];

const benefitters = [
  { label: "Exporters and manufacturers.", text: "Factory walk-throughs, product demonstrations, packaging and quality processes help overseas buyers trust you before any meeting." },
  { label: "Doctors, clinics and hospitals.", text: "Educational videos explaining conditions, treatments and what to expect can ease patient worries. Content must stay general, respect privacy and follow professional advertising rules." },
  { label: "Schools and colleges.", text: "Campus tours, facilities, student life and admission guidance help parents and students decide." },
  { label: "Real estate, interiors and events.", text: "Project walk-throughs, before-and-after videos and event highlights show quality far better than photos alone." },
  { label: "Retailers and food brands.", text: "Product showcases, how-to-use videos and behind-the-scenes content create connection." },
  { label: "Service providers and professionals.", text: "Short explainers, case studies and answers to common questions position you as an expert." },
];

const videoIdeas = [
  { label: "Explainers:", text: "“How does this service work?”" },
  { label: "Product demonstrations:", text: "show the product in use." },
  { label: "Customer questions answered:", text: "pick the top ten questions you hear and answer one per video." },
  { label: "Behind the scenes:", text: "your workshop, team, process or quality checks." },
  { label: "Project walk-throughs:", text: "completed work, with commentary." },
  { label: "Testimonials:", text: "short videos from happy customers, with permission." },
  { label: "Tips and guides:", text: "simple advice in your field." },
  { label: "Comparisons:", text: "helping customers choose between options." },
  { label: "Event and launch videos:", text: "openings, exhibitions, new arrivals." },
];

const approach = [
  { label: "Understand your business and audience.", text: "Who are your customers, what do they ask and where do they watch?" },
  { label: "Plan the channel.", text: "Name, description, branding, links and playlists, so the channel looks professional from day one." },
  { label: "Build a content plan.", text: "A simple calendar of video topics based on real customer questions and search demand." },
  { label: "Optimize every video.", text: "Titles, descriptions, tags, thumbnails and chapters written for both viewers and search, in the language your customers use." },
  { label: "Connect to your business.", text: "Clear links to your website, contact page and WhatsApp, with calls to action in the video." },
  { label: "Promote and distribute.", text: "Share videos on your website, social profiles, WhatsApp and Google Business Profile." },
  { label: "Consider paid video campaigns.", text: "Targeted video advertising can reach new audiences while the channel grows." },
  { label: "Measure and improve.", text: "Review what people watch, where they stop and what leads to enquiries." },
];

const videoSeo = [
  "Clear, specific titles that match how people search, in English, Hindi or Hinglish",
  "Helpful descriptions with a short summary, relevant keywords and your website link",
  "Eye-catching, honest thumbnails that match the content",
  "Chapters so viewers can jump to the part they need",
  "Captions or subtitles, which help accessibility and understanding",
  "Playlists that group related videos",
  "Strong openings, because viewers decide within seconds",
];

const websiteItems = [
  "Embedding relevant videos on service, product and about pages",
  "Adding video to your homepage to explain what you do",
  "Including video testimonials on your trust or portfolio pages",
  "Linking each video back to a matching page on your site",
];

const measureItems = [
  "Watch time and retention: do people stay and watch?",
  "Click-throughs to your website or WhatsApp",
  "Enquiries and calls that mention the video",
  "Subscribers, as a sign of growing interest",
  "Traffic sources: search, suggested videos, external links",
  "Most-watched topics, which guide your next videos",
];

const mistakes = [
  "Posting randomly with no plan",
  "Making videos about the business instead of the customer’s questions",
  "Poor audio, which drives viewers away faster than imperfect video",
  "Weak titles and thumbnails",
  "No link or call to action",
  "Buying views or subscribers, which violates platform rules and can harm the channel",
  "Giving up too early",
];

const needs = [
  "Your business goals and target customers",
  "The top questions customers ask you",
  "Access to products, projects, premises or people to feature",
  "A person who can approve videos and answer questions",
  "Your existing logo, brand colors and contact details",
];

const faqs = [
  { q: "What does a YouTube marketing agency do?", a: "It plans your channel and content, optimizes videos for search, supports promotion and ads, and reports on results." },
  { q: "Do I need professional videos to start?", a: "No. Clear audio and helpful content matter more. Start simple and improve as you grow." },
  { q: "How long does it take to see results?", a: "Growth is gradual. Consistent, useful videos build visibility over months. No honest agency can promise a timeline." },
  { q: "Can you guarantee views or subscribers?", a: "No. We never buy views or subscribers, which breaks platform rules and can harm your channel." },
  { q: "What types of videos work best for local businesses?", a: "Customer question answers, product demonstrations, project walk-throughs, testimonials and behind-the-scenes content." },
  { q: "Can YouTube help my website?", a: "Yes. Embedded videos build trust, keep visitors longer and link people to your contact options." },
  { q: "Is YouTube useful for clinics and schools?", a: "Yes, with care. Keep content general and respectful of privacy, and follow professional advertising rules." },
  { q: "Can you run video ads?", a: "We can plan targeted video campaigns as part of your digital marketing, with budgets and goals agreed in advance." },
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

const PlainList = ({ items, ordered = false }) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={ordered ? olClass : ulClass}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Tag>
  );
};

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              YouTube Marketing Agency in Moradabad: Use Video to Be Found,
              Trusted and Chosen
            </h1>

            <p>
              YouTube is the second most visited search destination for many
              people, and it is where they go to see how things work before they
              decide. A customer who wants to know what a treatment involves,
              how a product is made, what a school is like or whether a builder
              is trustworthy will often watch a video first. A business that
              shows up with clear, helpful videos earns trust before the first
              phone call.
            </p>

            <p>
              This guide explains YouTube marketing for Moradabad businesses:
              what it is, what kinds of videos work, how to be found, how to
              measure results and how Zentrix Infotech can plan it as part of
              your wider digital marketing. It is written honestly, with no
              promises of overnight fame, because real YouTube growth is built
              step by step.
            </p>

            <h3 className={h3Class}>What Is YouTube Marketing?</h3>

            <p>
              YouTube marketing means using YouTube to reach customers, build
              trust and generate enquiries for your business. It includes:
            </p>

            <PlainList items={whatItIncludes} />

            <p>
              The goal is not views for their own sake. It is to turn viewers
              into enquiries, visits, orders and loyal customers.
            </p>

            <h3 className={h3Class}>Why YouTube Works for Local Businesses</h3>

            <LabelList items={whyItWorks} />

            <h3 className={h3Class}>Which Moradabad Businesses Benefit Most?</h3>

            <LabelList items={benefitters} />

            <h3 className={h3Class}>Video Ideas That Work</h3>

            <p>
              You do not need a film crew to begin. Start with videos that
              answer real customer questions.
            </p>

            <LabelList items={videoIdeas} />

            <p>
              Short vertical videos, or Shorts, are great for quick tips and
              highlights. Longer videos suit detailed explanations and
              walk-throughs.
            </p>

            <h3 className={h3Class}>Our YouTube Marketing Approach</h3>

            <p>
              We plan YouTube as part of your overall digital marketing, so
              videos connect with your website, search presence and campaigns.
            </p>

            <LabelList items={approach} ordered />

            <h3 className={h3Class}>How to Be Found: Video SEO Basics</h3>

            <p>
              YouTube is also a search engine, and videos can appear in Google
              results. Good video SEO includes:
            </p>

            <PlainList items={videoSeo} />

            <p>
              Honest titles and thumbnails matter. Misleading ones may get
              clicks, but viewers leave quickly, and that hurts performance.
            </p>

            <h3 className={h3Class}>Combining YouTube With Your Website</h3>

            <p>Videos work even harder on your website. We recommend:</p>

            <PlainList items={websiteItems} />

            <p>
              This keeps visitors longer, builds trust and helps them take the
              next step. Our web development team builds websites with
              fast-loading video sections and clear contact paths.
            </p>

            <h3 className={h3Class}>Paid Video Advertising</h3>

            <p>
              Organic growth takes time, so many businesses add video ads. These
              can reach people by location, interests and search behavior. Used
              well, ads introduce your brand to new viewers and bring them to
              your channel or website. The key is a clear message, a strong
              first few seconds and a simple call to action. We plan campaigns
              within your budget and review results regularly, without
              guaranteeing specific outcomes.
            </p>

            <h3 className={h3Class}>What to Measure</h3>

            <p>
              Focus on numbers that connect to business results, not just views.
            </p>

            <PlainList items={measureItems} />

            <p>
              A modest channel that brings steady, relevant enquiries is worth
              more than one with many views and no customers.
            </p>

            <h3 className={h3Class}>Common YouTube Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Proof of Our Digital Marketing Work</h3>

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects completed for over 270 clients. Clients describe results
              from digital campaigns in their own words. Hawk Eye Shooting
              Institute said targeted ads helped make its grand opening a
              success and now bring consistent student enquiries through
              Instagram and Google. Kairvi Fort Resort said the digital
              campaigns brought real results with a noticeable boost in bookings
              during peak seasons. Intirio World said the digital marketing push
              helped it generate qualified leads consistently.
            </p>

            <p>
              We do not promise views, subscribers or fast results, because
              audience growth depends on your content, consistency and market.
            </p>

            <h3 className={h3Class}>What We Need From You</h3>

            <PlainList items={needs} />

            <h3 className={h3Class}>Start Small and Build</h3>

            <p>
              You do not need dozens of videos to begin. Start with five to ten
              helpful videos that answer your customers&apos; most common
              questions, set up the channel properly and link everything to your
              website. Review results after a few months and build on what
              works.
            </p>

            <h3 className={h3Class}>Talk to Zentrix Infotech</h3>

            <p>
              Tell us about your business, and we will suggest a practical
              YouTube plan that fits your goals, budget and wider digital
              marketing.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Visit:</strong> 12/11, Buddhi Vihar Phase 2, Moradabad,
                Uttar Pradesh 244001
              </li>
              <li>
                <strong>Call:</strong>{" "}
                <a href="tel:+917248800839" className={linkClass}>
                  +91 72488 00839
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a
                  href="https://wa.me/916397036898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  +91 63970 36898
                </a>
              </li>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                  info@zentrixinfotech.com
                </a>
              </li>
            </ul>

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
              currentSlug="/moradabad/youtube-marketing-agency-moradabad"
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