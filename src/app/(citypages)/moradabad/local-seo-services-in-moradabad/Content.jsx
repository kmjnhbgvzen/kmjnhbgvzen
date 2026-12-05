import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";

const rankingFactors = [
  { label: "Relevance:", text: "How well your profile and website match what the person is searching for. Complete, accurate information and clear service descriptions help." },
  { label: "Distance:", text: "How close your business is to the searcher or to the location they mention. You cannot change where you are, but you can make sure your location details are correct." },
  { label: "Prominence:", text: "How well known and trusted your business appears. Reviews, mentions, your website quality and your overall online presence all play a part." },
];

const services = [
  { label: "Local SEO audit:", text: "We review your profile, website, listings, reviews and competitors to find the biggest gaps." },
  { label: "Google Business Profile optimisation:", text: "We complete and improve every important section, from categories and services to photos and posts." },
  { label: "Local keyword research:", text: "We find the phrases nearby customers use, in English, Hindi and mixed language." },
  { label: "Local landing pages:", text: "We build helpful pages for each service and for areas you truly serve." },
  { label: "Listings and citations:", text: "We keep your business name, address and phone number consistent across trusted directories." },
  { label: "Review strategy:", text: "We help you ask for genuine reviews and respond to them well." },
  { label: "On-site local signals:", text: "Contact details, maps, schema and mobile-friendly design that support local relevance." },
  { label: "Tracking and reporting:", text: "We measure calls, direction requests, website visits and enquiries from local search." },
];

const profileChecklist = [
  "Business name matches your real-world name, with no extra keywords",
  "Primary and secondary categories chosen accurately",
  "Correct address, service areas and phone number",
  "Accurate opening hours, including holidays",
  "A clear business description in natural language",
  "Services and products listed with helpful details",
  "Real, recent photos of your place, team and work",
  "Regular posts about offers, news and events",
  "Questions and answers monitored",
  "Messaging and call options turned on where useful",
  "Website link pointing to the most relevant page",
];

const reviewPoints = [
  { label: "Ask at the right moment.", text: "Request a review right after a satisfied customer experience, by WhatsApp, message or a simple link." },
  { label: "Make it easy.", text: "Share a direct review link and a short note of thanks." },
  { label: "Never buy or fake reviews.", text: "This breaks guidelines and damages trust." },
  { label: "Reply to every review.", text: "Thank happy customers by name and mention the service. For critical reviews, respond politely, acknowledge the problem and offer to resolve it offline." },
  { label: "Learn from feedback.", text: "Repeated comments show where your service can improve." },
];

const monthlyRoutine = [
  "Check profile accuracy, hours and categories",
  "Add fresh photos and one or more posts",
  "Review new reviews and responses",
  "Check listings for changes or duplicates",
  "Review calls, direction requests and search terms",
  "Improve or add one local page or helpful content piece",
  "Share a short, plain-language report",
];

const industries = [
  { label: "Hospitals and clinics:", text: "Accurate department, doctor and timing information, with careful, truthful content and respect for patient privacy." },
  { label: "Retail stores and dealers:", text: "Product and category details, offers, store photos and nearby searches." },
  { label: "Schools and coaching institutes:", text: "Course pages, admission details and parent reviews." },
  { label: "Restaurants, bakeries and resorts:", text: "Photos, menus, booking links and strong review habits." },
  { label: "Real estate and builders:", text: "Project locations, site visit details and enquiry forms." },
  { label: "Service providers and repair businesses:", text: "Service area clarity, quick contact options and trust-building reviews." },
  { label: "Exporters and manufacturers:", text: "A complete business profile and listings that help buyers verify you are real and established." },
];

const myths = [
  { myth: "Adding the city name everywhere improves rankings.", fact: "Natural, useful content works better than repetition." },
  { myth: "One profile setup is enough.", fact: "Profiles need regular updates and review care." },
  { myth: "Reviews do not matter if your service is good.", fact: "Customers and Google both rely on them." },
  { myth: "Anyone can guarantee the top map spot.", fact: "No one controls Google results, and honest providers never promise a fixed position." },
];

const chooseChecks = [
  "Ask to see your profile audit before you agree to anything.",
  "Make sure the business profile stays in your name and under your control.",
  "Avoid anyone who guarantees the top spot on Maps.",
  "Check how reviews will be collected, and decline fake review schemes.",
  "Prefer a team that can also improve your website.",
];

const faqs = [
  { q: "What is local SEO?", a: "It helps your business appear in Google Maps and local search results when nearby customers look for your services." },
  { q: "How is local SEO different from regular SEO?", a: "Local SEO targets nearby searches and focuses on your map profile, reviews and listings, along with your website." },
  { q: "How long does local SEO take?", a: "Profile improvements can help quickly, but steady gains usually take a few months of consistent work." },
  { q: "Do reviews really matter?", a: "Yes. Reviews build customer trust and support your visibility, so we help you collect genuine ones." },
  { q: "Can you guarantee a top map position?", a: "No. No one controls Google results. We promise honest work, clear tracking and regular reports." },
  { q: "How much do local SEO services cost?", a: "Cost depends on your competition, number of services and goals. Share your needs and we will send a written proposal." },
  { q: "Will I keep control of my Google Business Profile?", a: "Yes. The profile should stay in your name, and we work with the access you give us." },
  { q: "Do I need a website for local SEO?", a: "A good website strengthens local SEO. We can build or improve one for you." },
  { q: "How do I get started?", a: "Call +91 72488 00839 or message us on WhatsApp at +91 63970 36898 to book a local SEO audit discussion." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Local SEO Services in Moradabad: Be the Business People Find
              Nearby
            </h1>

            <p>
              When someone nearby searches for a doctor, a dealer, a school, a
              restaurant or a repair service, Google often shows a map with
              three businesses at the top. Those three get most of the calls and
              visits. Local SEO is the work that helps your business earn a
              place in that spot and in the local search results around it.
              Zentrix Infotech provides local SEO services in Moradabad built
              around real customer behaviour: searching on a phone, checking
              reviews and calling or visiting within minutes. From our office in
              Buddhi Vihar Phase 2, we have delivered 250+ projects for 270+
              clients with a 4.7 out of 5 rating.
            </p>

            <h3 className={h3Class}>What Local SEO Is</h3>

            <p>
              Local SEO is the part of search engine optimization that helps
              your business appear when people search for products or services
              in or near a location. It covers your Google Business Profile, map
              listings, reviews, local pages on your website, business details
              across the web and the signals that tell Google you are a real,
              trusted business in your area.
            </p>

            <p>
              Unlike general SEO, local SEO focuses on nearby customers who are
              ready to act. A person searching for a service near me usually
              wants to call or visit soon, which is why local visibility often
              brings high-quality enquiries.
            </p>

            <h3 className={h3Class}>Three Factors Behind Local Rankings</h3>

            <p>
              Google explains that local results are based mainly on three
              things.
            </p>

            <ul className={ulClass}>
              {rankingFactors.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              Local SEO work is about improving relevance and prominence as much
              as possible, since distance is fixed.
            </p>

            <h3 className={h3Class}>Our Local SEO Services</h3>

            <ul className={ulClass}>
              {services.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>A Google Business Profile Checklist</h3>

            <p>
              Your profile is often the first thing customers see. We check
              these points carefully.
            </p>

            <ul className={ulClass}>
              {profileChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              Accuracy matters. Profiles that use misleading names or fake
              addresses risk suspension, so we follow Google guidelines closely.
            </p>

            <h3 className={h3Class}>Reviews: Earning Trust the Right Way</h3>

            <p>
              Reviews influence both rankings and decisions. People read them
              carefully, often more than your own description.
            </p>

            <ul className={ulClass}>
              {reviewPoints.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p>
              A steady flow of genuine reviews is more valuable than a sudden
              burst.
            </p>

            <h3 className={h3Class}>Local Pages and Content on Your Website</h3>

            <p>
              Your website supports your map presence. We create pages that
              answer local needs, such as a page for each main service, a clear
              contact and location page, and helpful guides that address
              questions people in Moradabad actually ask. We create area pages
              only for places you truly serve, with unique, useful content and
              not copied text. This builds relevance without risking quality.
            </p>

            <h3 className={h3Class}>Keeping Your Business Details Consistent</h3>

            <p>
              Search engines compare your name, address and phone number across
              the web. When details differ between directories, social pages and
              your website, trust drops. We audit major listings, correct
              errors, remove duplicates where possible and keep the information
              consistent over time.
            </p>

            <h3 className={h3Class}>Built for Mobile Customers</h3>

            <p>
              Most local searches happen on phones, so your website must load
              fast, show clear call and direction buttons and make WhatsApp and
              contact options easy to use. As a web development company, we can
              fix these issues directly.
            </p>

            <h3 className={h3Class}>A Monthly Local SEO Routine</h3>

            <p>Local SEO rewards steady care. Each month we typically:</p>

            <ul className={ulClass}>
              {monthlyRoutine.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Local SEO for Different Moradabad Businesses</h3>

            <ul className={ulClass}>
              {industries.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Local SEO Myths</h3>

            <ul className={ulClass}>
              {myths.map((item) => (
                <li key={item.myth}>
                  <strong>Myth:</strong> {item.myth} <strong>Fact:</strong>{" "}
                  {item.fact}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Proof From Our Work</h3>

            <p>
              Our clients have shared practical outcomes. Ahlawat Pharmacy said
              its online presence was almost zero before, and now people
              discover it through search and social ads, with orders and footfall
              growing steadily. Jai Balaji Bath and Tiles shared that its local
              visibility improved drastically and that a steady flow of
              enquiries comes through social media and search. Jigyasa Hospital
              reported a consistent rise in patient enquiries through Google and
              social media.
            </p>

            <h3 className={h3Class}>
              How to Choose a Local SEO Company in Moradabad
            </h3>

            <ul className={ulClass}>
              {chooseChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className={h3Class}>Talk to Our Local SEO Team</h3>

            <p>
              Ready to be found by more nearby customers? Visit us at 12/11,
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
              . Tell us about your business, and we will suggest a clear first
              step.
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
              currentSlug="/local-seo-services-in-moradabad"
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