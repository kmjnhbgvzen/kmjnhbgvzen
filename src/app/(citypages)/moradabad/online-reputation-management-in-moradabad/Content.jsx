import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "mb-3 font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const faqs = [
  { q: "What is online reputation management?", a: "It is the ongoing work of monitoring and shaping how your business appears in reviews, search results and social media." },
  { q: "How can I get more Google reviews?", a: "Ask genuine customers right after good service and share a direct review link. Never buy or write fake reviews." },
  { q: "Can you remove negative reviews?", a: "Only platforms can remove reviews, and only if they break policy. We help report violations and reply professionally." },
  { q: "How should I respond to a bad review?", a: "Stay calm, thank the reviewer, acknowledge the issue and offer a private way to resolve it." },
  { q: "Does ORM help with local search?", a: "Yes. A complete profile and genuine, regularly answered reviews support local visibility, though rankings cannot be guaranteed." },
  { q: "Is reputation management useful for small businesses?", a: "Yes. Even a few genuine reviews and an accurate profile can strongly influence new customers." },
  { q: "How long does it take to improve my reputation?", a: "It builds gradually as you collect real reviews and keep your presence accurate and active." },
  { q: "Can doctors and clinics use ORM?", a: "Yes, with care. Replies must respect patient privacy and stay general, with details handled privately." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Online Reputation Management in Moradabad: Build, Protect and Grow
              Your Brand&apos;s Good Name
            </h1>

            <p>
              Before a customer calls, visits or orders, they usually search for
              you. They read your Google reviews, look at your website, check
              your social pages and sometimes read what strangers have said
              about you. In a few minutes, they decide whether you feel
              trustworthy.
            </p>

            <p>
              That first impression is your online reputation. In a city like
              Moradabad, where word of mouth has always mattered, it now travels
              through Google, WhatsApp and social media. This guide explains
              online reputation management (ORM) in simple terms: what it is,
              why it matters for local businesses, what actually works and how
              Zentrix Infotech can help you manage it honestly and sustainably.
            </p>

            <h3 className={h3Class}>What Is Online Reputation Management?</h3>

            <p>
              Online reputation management is the ongoing work of shaping,
              monitoring and protecting how your business appears online. It
              includes:
            </p>

            <ul className={ulClass}>
              <li>Reviews on Google and other platforms</li>
              <li>Search results that appear when someone searches your name</li>
              <li>Your own website and profiles, which you control</li>
              <li>Social media pages and comments</li>
              <li>News mentions, directories and listings</li>
              <li>How you respond to praise, questions and criticism</li>
            </ul>

            <p>
              ORM is not about hiding problems or tricking people. It is about
              making sure the true story of your business is visible, accurate
              and easy to find, and that you handle problems professionally.
            </p>

            <h3 className={h3Class}>
              Why Reputation Matters for Moradabad Businesses
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Trust drives decisions.</strong> People choose
                businesses they feel confident in. Strong, genuine reviews and a
                professional presence make that choice easier.
              </li>
              <li>
                <strong>Local search depends on it.</strong> Reviews and profile
                quality influence how local businesses appear in map results and
                search.
              </li>
              <li>
                <strong>Exporters and B2B firms are judged online.</strong>{" "}
                Foreign buyers and business partners often research a company
                thoroughly before making contact.
              </li>
              <li>
                <strong>Healthcare is highly trust-sensitive.</strong> Patients
                rely heavily on reviews and doctor information when choosing
                where to go.
              </li>
              <li>
                <strong>One bad experience can spread.</strong> A single
                unanswered complaint can shape how many people see your
                business.
              </li>
              <li>
                <strong>Silence is a signal.</strong> A business with no
                reviews, outdated information or ignored complaints can look
                inactive or careless.
              </li>
            </ul>

            <h3 className={h3Class}>
              The Building Blocks of a Healthy Online Reputation
            </h3>

            <ol className={olClass}>
              <li>
                <strong>A strong, accurate website.</strong> Your site is the
                one place you fully control. It should show who you are, what
                you do, real work, genuine testimonials and clear contact
                details.
              </li>
              <li>
                <strong>A complete Google Business Profile.</strong> Correct
                name, address, phone number, timings, categories, photos and a
                clear description. Many customers see this before they see your
                website.
              </li>
              <li>
                <strong>Genuine customer reviews.</strong> A steady flow of
                honest reviews from real customers is the strongest reputation
                asset you can build.
              </li>
              <li>
                <strong>Active, professional social profiles.</strong> Updated
                pages with real content and prompt replies.
              </li>
              <li>
                <strong>Consistent information everywhere.</strong> The same
                name, address and phone number across directories and listings.
              </li>
              <li>
                <strong>Helpful content.</strong> Articles, guides and case
                studies that show your expertise and answer customer questions.
              </li>
            </ol>

            <h3 className={h3Class}>How to Get More Genuine Reviews</h3>

            <p>
              Many happy customers never leave a review unless asked. The right
              way to ask is simple.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Ask at the right moment,</strong> right after a
                successful delivery, completed project or good service.
              </li>
              <li>
                <strong>Make it easy.</strong> Share a direct link to your
                Google review page by WhatsApp or message.
              </li>
              <li>Ask everyone, not just those you expect to say good things.</li>
              <li>
                <strong>Say thank you.</strong> Reply to every review, positive
                or negative.
              </li>
              <li>Train your team to mention reviews politely when appropriate.</li>
            </ul>

            <p>
              <strong>Never buy or write fake reviews.</strong> Platforms
              actively detect and remove them, they can lead to penalties and
              they destroy trust if discovered. Only real customers should
              review your business.
            </p>

            <h3 className={h3Class}>How to Respond to Negative Reviews</h3>

            <p>
              A negative review is not the end of the world. How you respond
              often matters more than the review itself, because future
              customers read your reply.
            </p>

            <ol className={olClass}>
              <li>
                <strong>Pause.</strong> Do not respond in anger.
              </li>
              <li>Thank the reviewer for the feedback.</li>
              <li>Acknowledge the problem without making excuses.</li>
              <li>
                Offer a clear next step, such as a phone number or email to
                resolve it.
              </li>
              <li>Keep it short and polite.</li>
              <li>
                Follow up offline and, if the issue is resolved, you can politely
                mention it.
              </li>
            </ol>

            <p>
              <strong>Sample structure:</strong> &quot;Thank you for sharing
              this. We are sorry your experience did not meet expectations. We
              would like to understand what happened and put it right. Please
              contact us at [phone or email].&quot;
            </p>

            <p>
              Do not argue publicly, blame the customer or share private
              details. For doctors and clinics especially, never confirm or
              discuss patient details in a public reply. Keep responses general
              and invite the person to contact you privately.
            </p>

            <h3 className={h3Class}>What About Fake or Unfair Reviews?</h3>

            <p>
              If a review is clearly fake, abusive, from a competitor or
              violates platform rules, you can report it to the platform.
              Removal depends entirely on the platform&apos;s own policies, and
              no agency can promise to delete a review. Be wary of anyone who
              guarantees removal. A calm, professional public reply is often the
              best response, and it shows readers you handle problems fairly.
            </p>

            <h3 className={h3Class}>Managing Your Search Results</h3>

            <p>
              When someone searches your business name, they should find
              accurate, positive and useful results. To support this:
            </p>

            <ul className={ulClass}>
              <li>Keep your website well structured and regularly updated</li>
              <li>Claim and complete your business profiles</li>
              <li>Publish content that answers real questions</li>
              <li>Maintain active, professional social pages</li>
              <li>Fix inaccurate listings and outdated information</li>
            </ul>

            <p>
              Over time, strong official and genuine content naturally takes up
              more of the space customers see.
            </p>

            <h3 className={h3Class}>Monitoring: Know What Is Being Said</h3>

            <p>
              You cannot manage what you do not see. Good ORM includes regular
              checks of:
            </p>

            <ul className={ulClass}>
              <li>New Google and platform reviews</li>
              <li>Mentions of your business name on social media</li>
              <li>Comments and messages on your pages</li>
              <li>Changes to your listings</li>
              <li>Search results for your name and main services</li>
            </ul>

            <p>
              Even a simple weekly routine, such as ten minutes to review new
              feedback, prevents small issues from growing.
            </p>

            <h3 className={h3Class}>
              Reputation Management for Different Moradabad Businesses
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Doctors, clinics and hospitals.</strong> Focus on
                accurate profiles, patient-friendly information and
                professional, privacy-respecting replies. Jigyasa
                Hospital&apos;s team has described its website as clean and
                professional, with easy appointment booking, which is the kind
                of positive impression a medical practice wants to give.
              </li>
              <li>
                <strong>Exporters and manufacturers.</strong> Keep your website,
                catalogue and company profile polished, since buyers research
                suppliers carefully before contacting them.
              </li>
              <li>
                <strong>Retail and food businesses.</strong> Encourage reviews
                after orders, respond quickly to complaints and show real
                photos.
              </li>
              <li>
                <strong>Real estate, interiors and events.</strong> Show
                completed projects and genuine client feedback. Clients such as
                Vasterior and PS Decor have described their websites as modern
                and effective at presenting their work.
              </li>
              <li>
                <strong>Education.</strong> Share accurate information,
                achievements and student-friendly updates, and keep your
                listings consistent.
              </li>
              <li>
                <strong>Professionals and service providers.</strong> Build
                trust through clear credentials, case studies and genuine
                testimonials.
              </li>
            </ul>

            <h3 className={h3Class}>A Simple Crisis Plan</h3>

            <p>
              Sometimes a problem grows quickly, such as a viral complaint or a
              misunderstanding on social media. Have a plan ready.
            </p>

            <ol className={olClass}>
              <li>Assign one spokesperson so responses are consistent.</li>
              <li>Gather the facts before replying.</li>
              <li>Respond promptly and politely, acknowledging concerns.</li>
              <li>Move detailed discussion to private channels.</li>
              <li>
                Fix the underlying issue, because a good reply cannot cover a
                continuing problem.
              </li>
              <li>Learn from it and update your processes.</li>
            </ol>

            <h3 className={h3Class}>How Zentrix Infotech Can Help</h3>

            <p>
              Reputation work connects closely with the digital services we
              already provide. As a web development and digital marketing
              company, we can help you:
            </p>

            <ul className={ulClass}>
              <li>Build a professional website that makes a strong first impression</li>
              <li>Set up and optimize your online business profiles</li>
              <li>Create a simple, ethical system for requesting and responding to reviews</li>
              <li>Plan helpful content that showcases your expertise</li>
              <li>Manage social media presence and campaigns</li>
              <li>Set up a regular monitoring routine</li>
            </ul>

            <p>
              Our clients have shared their experience in their own words. Jai
              Balaji Bath and Tiles said local visibility improved and inquiries
              came in steadily through social media and search. Ahlawat Pharmacy
              said people now discover them through search and social ads. These
              stories show how a stronger, more visible online presence supports
              trust and growth.
            </p>

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects completed for over 270 clients. We do not promise instant
              results or guaranteed outcomes, because reputation is built
              through consistent, honest work.
            </p>

            <h3 className={h3Class}>Be Realistic About Results</h3>

            <p>
              Reputation takes time. You can expect improvement as you collect
              more genuine reviews, respond consistently and keep your
              information accurate. No honest company can guarantee a specific
              star rating, the removal of any review or a certain search
              position.
            </p>

            <h3 className={h3Class}>Talk to Our Team</h3>

            <p>
              Share your concerns and goals, and we will suggest a practical,
              honest plan for your business.
            </p>

            <p>
              <span role="img" aria-label="location">
                📍
              </span>{" "}
              <strong>Visit:</strong> 12/11, Buddhi Vihar Phase 2, Moradabad,
              Uttar Pradesh 244001
              <br />
              <span role="img" aria-label="phone">
                📞
              </span>{" "}
              <strong>Call:</strong>{" "}
              <a href="tel:+917248800839" className={linkClass}>
                +91 72488 00839
              </a>
              <br />
              <span role="img" aria-label="whatsapp">
                💬
              </span>{" "}
              <strong>WhatsApp:</strong>{" "}
              <a
                href="https://wa.me/916397036898"
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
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
            </p>

            <h3 className={h3Class}>Frequently Asked Questions</h3>

            <div className="mt-6 space-y-6">
              {faqs.map((faq, index) => (
                <div key={faq.q}>
                  <h4 className={h4Class}>
                    {index + 1}. {faq.q}
                  </h4>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/online-reputation-management-moradabad"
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