import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const differences = [
  { label: "Accuracy comes first.", text: "Doctor names, timings, departments, emergency contact numbers and addresses must be correct everywhere." },
  { label: "Ethics matter.", text: "Medical advertising has rules, and exaggerated claims or misleading promises are not acceptable." },
  { label: "Privacy is essential.", text: "Patient stories, photos and reports are used only with clear consent, and sensitive data is protected." },
  { label: "Many people decide together.", text: "The patient, family members and often a referring doctor are all involved." },
  { label: "Speed saves trust.", text: "An enquiry that waits for hours can lose a patient to another hospital." },
];

const hospitalTypes = [
  { title: "Nursing Homes and Small Hospitals", text: "Focus on the basics done well: a clear website, a verified Google Business Profile, accurate doctor and service pages, patient reviews and fast phone and WhatsApp response. Start with a few strong foundations before adding advertising." },
  { title: "Multispecialty Hospitals", text: "Focus on department-wise visibility. Each major department, such as cardiology, orthopaedics, maternity or paediatrics, needs its own page, doctor profiles and relevant content. Add search and social campaigns for important services and health-check packages." },
  { title: "Super-Speciality and Single-Speciality Centres", text: "Focus on depth and trust. Detailed treatment pages, doctor credentials, patient education content, second-opinion information and referral relationships matter most." },
  { title: "Eye, Dental, Maternity and Diagnostic Centres", text: "Focus on convenience and clarity. Appointment booking, location, timings, treatment explanations and reviews drive most decisions." },
];

const serviceBlocks = [
  { title: "Website and Appointment Experience", text: "A fast, mobile-friendly website with clear department pages, doctor profiles, contact details and simple appointment forms. Emergency information should be easy to spot on every page." },
  { title: "Search Engine Optimization (SEO)", text: "We help patients find you when they search for hospitals, specialists, treatments and services in Moradabad. This covers keywords in English, Hindi and Hinglish, treatment and doctor pages, technical health of the website and local search signals. SEO takes time, and we make no ranking promises." },
  { title: "Google Business Profile and Local Search", text: "Accurate hospital and department listings, correct timings, photos, services, posts and review replies help people find and trust you on Google Search and Maps." },
  { title: "Content Marketing", text: "Patient-friendly articles, FAQs and guides in simple language help families understand conditions, procedures and preparation. Medical content should be reviewed by your doctors before publication." },
  { title: "Social Media Marketing", text: "Awareness days, health tips, doctor introductions, facility updates and event announcements keep your community informed. We respect patient privacy and use no patient content without consent." },
  { title: "Paid Advertising", text: "Search and social ads can support health camps, new departments, specialist visits, health packages and seasonal campaigns. We follow platform policies for healthcare advertising and keep messages factual." },
  { title: "Reputation and Review Management", text: "We help you build a simple process for requesting reviews from willing patients and responding politely and professionally. Responses never reveal patient information." },
  { title: "Tracking and Reporting", text: "We track calls, forms, appointment requests, WhatsApp messages and website actions, then give reports that leadership can understand." },
];

const roles = [
  { label: "Management or director:", text: "approves goals, budget and ethical boundaries." },
  { label: "Doctors:", text: "review medical content and provide profile details." },
  { label: "Front desk and call centre:", text: "respond to calls and messages quickly and record the source of each enquiry." },
  { label: "Department heads:", text: "share updates about new services, equipment, timings and camps." },
  { label: "Patient relations or feedback team:", text: "handle review requests and replies." },
  { label: "Marketing coordinator:", text: "one person who works with us weekly." },
];

const enquirySteps = [
  "Answer calls and messages quickly and politely.",
  "Use a short script covering greeting, the need of the patient, department, doctor availability and next step.",
  "Record every enquiry with its source, such as Google, social media, referral or walk-in.",
  "Follow up on missed calls and incomplete forms.",
  "Review the numbers every week.",
];

const process = [
  { label: "Discovery.", text: "We understand your hospital, departments, doctors, patient mix and goals." },
  { label: "Audit.", text: "We review your website, Google profile, search visibility, social pages, reviews and any running ads." },
  { label: "Priorities.", text: "We agree on the first set of actions based on your size and needs." },
  { label: "Foundation.", text: "We fix or build the website pages, listings and tracking that campaigns depend on." },
  { label: "Launch.", text: "We start content, search work and campaigns in stages." },
  { label: "Coordinate.", text: "We hold regular check-ins with your marketing coordinator for approvals and updates." },
  { label: "Report and improve.", text: "Each month you receive a clear report, and we adjust based on real enquiry data." },
];

const dashboard = [
  { label: "Total enquiries by source:", text: "Google, social media, ads, referral and walk-in" },
  { label: "Calls and appointment requests", text: "received" },
  { label: "Missed calls", text: "and follow-up status" },
  { label: "Top-performing", text: "departments and pages" },
  { label: "Google Business Profile", text: "views, calls and direction requests" },
  { label: "New reviews", text: "and average rating" },
  { label: "Campaign activity", text: "and ad spend" },
  { label: "Actions planned", text: "for next month" },
];

const costFactors = [
  "The size of the hospital and number of departments",
  "The condition of your current website and listings",
  "The amount of content and creative design needed",
  "Whether you run paid campaigns, since ad spend is separate from service fees",
  "The level of competition for your key services",
  "Reporting and coordination needs",
];

const whyUs = [
  { label: "Experience across industries:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Healthcare experience:", text: "one hospital client described their website as clean, professional and easy for booking appointments, and reported a consistent rise in patient enquiries through Google and social media after our marketing efforts." },
  { label: "Website and marketing together:", text: "we build the website and run the marketing, so there are fewer gaps between design, development and campaigns." },
  { label: "A Moradabad team:", text: "we understand local patients, families and referral habits." },
  { label: "Careful, ethical communication:", text: "we avoid exaggerated claims, protect patient privacy and follow platform and advertising rules." },
  { label: "Honest expectations:", text: "we do not guarantee patient numbers or rankings. We promise careful work, clear tracking and steady improvement." },
];

const mistakes = [
  "Running ads while the website is slow or unclear",
  "Listing wrong timings, doctors or phone numbers online",
  "Ignoring Google reviews or replying in a way that exposes patient details",
  "Promoting every department at once with no priority",
  "Using patient photos or stories without written consent",
  "Making medical claims that doctors have not reviewed",
  "Not tracking where enquiries come from",
  "Leaving enquiry handling to chance",
];

const faqs = [
  { q: "What is digital marketing for hospitals?", a: "It uses your website, search, Google profile, content, social media and ads to help patients find and trust your hospital." },
  { q: "Which service should a hospital start with?", a: "Start with a clear website, an accurate Google Business Profile and fast enquiry handling. Then add content and ads." },
  { q: "Is hospital advertising allowed online?", a: "Yes, within platform policies and medical advertising rules. We keep messages factual and avoid exaggerated claims." },
  { q: "Do you use patient stories or photos?", a: "Only with clear written consent, and patient privacy is always protected." },
  { q: "Can you guarantee more patients?", a: "No. We cannot guarantee patient numbers or rankings. We focus on visibility, trust and clear tracking." },
  { q: "How long does it take to see results?", a: "Ads can bring enquiries sooner. SEO and content build over months. We set realistic expectations after an audit." },
  { q: "How much does hospital digital marketing cost?", a: "Cost depends on hospital size, departments, content and ad spend. Share your goals for a clear proposal." },
  { q: "Do you handle Google reviews?", a: "We help set up a review process and polite replies that never reveal patient information." },
  { q: "Can you work with small nursing homes and large hospitals?", a: "Yes. We adjust the plan to your size, departments and budget." },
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

const TitledBlocks = ({ items }) =>
  items.map((block) => (
    <div key={block.title} className="space-y-3">
      <h4 className={h4Class}>{block.title}</h4>
      <p>{block.text}</p>
    </div>
  ));

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Digital Marketing for Hospitals in Moradabad
            </h2>

            <p>
              When a family in Moradabad needs a hospital, the search often
              starts on a phone. They look for the nearest hospital, a
              specialist, a facility with the right department, or a place their
              relatives recommended. They check the website, read reviews, look
              at the location and then call. If your hospital is easy to find,
              clear to understand and quick to respond, you are far more likely
              to be the one they choose.
            </p>

            <p>
              Zentrix Infotech provides digital marketing for hospitals in
              Moradabad, from the website and search visibility to Google
              profiles, content, ads and enquiry tracking. This page is written
              for hospital owners, directors and administrators. It explains what
              to plan, who needs to be involved inside the hospital and how to
              judge whether your marketing is actually helping patients reach
              you. Our office is at 12/11, Buddhi Vihar Phase 2, Moradabad, so we
              can meet your team in person.
            </p>

            <h3 className={h3Class}>Hospital Marketing Is Different</h3>

            <p>
              Hospitals are not like shops or restaurants. Patients are often
              anxious, decisions can be urgent and trust matters more than any
              offer. That changes how marketing should be done.
            </p>

            <LabelList items={differences} />

            <p>
              Good digital marketing respects all of this. It helps people find
              genuine information quickly, and it supports your reputation
              instead of risking it.
            </p>

            <h3 className={h3Class}>Marketing Needs by Hospital Type</h3>

            <p>
              A 20-bed nursing home and a large multispecialty hospital need
              different priorities. Here is a practical way to think about it.
            </p>

            <TitledBlocks items={hospitalTypes} />

            <h3 className={h3Class}>Our Digital Marketing Services for Hospitals</h3>

            <p>
              Zentrix Infotech combines web development, UI/UX design, SEO,
              social media, paid ads and content, so your hospital marketing sits
              on a strong digital base. Our hospital work includes a hospital
              website where easy appointment booking was a key goal, and our
              homepage also lists a well-known eye hospital among our clients.
            </p>

            <TitledBlocks items={serviceBlocks} />

            <h3 className={h3Class}>Who Inside the Hospital Needs to Be Involved</h3>

            <p>
              Marketing works only when the hospital side is ready. Before
              campaigns begin, assign clear responsibilities.
            </p>

            <LabelList items={roles} />

            <p>
              When one person owns the coordination, approvals move faster and
              information stays consistent.
            </p>

            <h3 className={h3Class}>Patient Enquiry Handling: The Missing Piece</h3>

            <p>
              Many hospitals spend on marketing and then lose enquiries at the
              phone. A simple process helps.
            </p>

            <ol className={olClass}>
              {enquirySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p>
              This habit alone often shows leadership what marketing is really
              bringing in.
            </p>

            <h3 className={h3Class}>Our Hospital Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>A Simple Dashboard for Hospital Leadership</h3>

            <p>
              Instead of long reports, leadership usually needs a one-page view.
              A useful monthly dashboard can include:
            </p>

            <LabelList items={dashboard} />

            <p>These numbers help you decide where to invest next.</p>

            <h3 className={h3Class}>Seasonal and Ongoing Health Themes</h3>

            <p>
              Health needs change through the year, and your content can follow
              them. Common themes include monsoon infections, winter respiratory
              care, summer hydration, festival-time health, pregnancy and child
              care, diabetes and heart health awareness, eye care and regular
              health check-ups. A simple annual calendar helps you plan ahead
              instead of reacting at the last minute.
            </p>

            <h3 className={h3Class}>What Affects the Cost of Hospital Digital Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Starting with the foundations and the departments that matter most,
              then expanding, is usually more effective than trying to market
              everything at once.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Hospital Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Hospital Marketing in Moradabad</h3>

            <p>
              Tell us about your hospital, your departments and what you want to
              improve, whether that is appointments, awareness or a new service
              launch. We will suggest a practical first step.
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
                  to discuss the goals of your hospital.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/digital-marketing-for-hospitals-in-moradabad"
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