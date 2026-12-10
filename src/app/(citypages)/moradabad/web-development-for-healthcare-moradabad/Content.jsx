import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const mustDo = [
  { label: "Gives clear information.", text: "Services, doctors, timings, location and contact details should be easy to find." },
  { label: "Builds trust.", text: "Real doctor profiles, genuine photos and accurate information reassure patients." },
  { label: "Makes action easy.", text: "Calling, requesting an appointment or finding directions should take a few taps." },
  { label: "Respects privacy.", text: "Patient information must be handled carefully." },
  { label: "Works for everyone.", text: "Text must be readable and pages must work for older visitors and mobile users." },
  { label: "Stays accurate.", text: "Outdated timings or services cause frustration and lost trust." },
];

const siteTypes = [
  { label: "Hospital websites.", text: "Department pages, specialist profiles, facilities, health check-up packages and emergency contact information." },
  { label: "Clinic websites.", text: "A compact, clear site for a single-doctor or small group practice." },
  { label: "Doctor profile websites.", text: "A personal site that presents qualifications, experience, services and appointment options." },
  { label: "Diagnostic and pathology lab websites.", text: "Test lists, sample collection information, report access details and contact options." },
  { label: "Pharmacy websites.", text: "Product information, store details and, where appropriate, ordering or enquiry options." },
  { label: "Dental, eye care and specialty clinic websites.", text: "Treatment pages that explain procedures in plain language." },
  { label: "Wellness and physiotherapy centre websites.", text: "Service pages, packages and booking options." },
  { label: "Healthcare landing pages.", text: "Focused pages for health camps, check-up offers and new services." },
];

const features = [
  { label: "Doctor profiles.", text: "Photo, qualifications, speciality, experience and consultation days, provided and approved by the doctor." },
  { label: "Service and department pages.", text: "Clear explanations of each service, so patients know what to expect." },
  { label: "Appointment request forms.", text: "Short forms that collect a name, phone number, preferred date and reason for visit." },
  { label: "Call and WhatsApp buttons.", text: "One-tap contact for visitors on mobile phones." },
  { label: "Health check-up packages.", text: "Pages that describe what each package includes." },
  { label: "Emergency and contact information.", text: "Prominent phone numbers, address, map and timings." },
  { label: "Insurance and facility information.", text: "Details that help patients plan their visit." },
  { label: "Patient education content.", text: "Simple articles and answers to common health questions, reviewed by a qualified doctor." },
  { label: "Photo and video gallery.", text: "Facility photos, equipment and team pictures supplied by you." },
  { label: "Testimonials.", text: "Genuine patient feedback shown with consent and without sharing private medical details." },
  { label: "Admin panel.", text: "An easy dashboard for updating doctors, timings, packages and announcements." },
  { label: "Report access or patient portal.", text: "Available only when built with proper security and agreed carefully with you." },
];

const security = [
  "Secure connections for the website",
  "Careful handling of form submissions",
  "Limited access for staff, with strong passwords",
  "Regular updates and maintenance",
  "Clear privacy policy and terms on the website",
  "Advice to avoid collecting more patient information than you need",
];

const responsible = [
  "A qualified doctor reviews all medical information before publishing.",
  "Pages describe services honestly and avoid exaggerated promises.",
  "Treatment results are not guaranteed, since outcomes differ between patients.",
  "Before and after photos and patient stories are shown only with proper consent.",
  "Emergency guidance directs people to call for immediate help rather than rely on a website.",
];

const design = [
  { label: "Simple navigation.", text: "Patients should find a doctor, service or phone number quickly." },
  { label: "Readable text.", text: "Comfortable font sizes and good contrast help older visitors." },
  { label: "Trustworthy visuals.", text: "Real photos of your doctors, rooms and team build more confidence than generic images." },
  { label: "Plain language.", text: "Medical terms are explained in simple words." },
  { label: "Mobile-first layout.", text: "Many patients and family members will visit from a phone." },
  { label: "Clear next steps.", text: "Every page should show how to call, message or request an appointment." },
];

const seo = [
  "Clear titles, descriptions and headings",
  "Separate pages for each service, treatment and doctor",
  "Accurate address, timings and contact details",
  "Clean web addresses",
  "Fast loading pages",
  "A structure search engines can understand",
];

const process = [
  { label: "Discovery.", text: "We learn about your practice, services, patients and goals." },
  { label: "Plan and quote.", text: "We list pages, features and timeline, and share a clear quotation." },
  { label: "Content planning.", text: "We organise doctor details, services and information for your review." },
  { label: "Design.", text: "You review layouts for desktop and mobile and share feedback." },
  { label: "Development.", text: "We build the website in stages so you can see progress." },
  { label: "Testing.", text: "We check forms, links, speed, security basics and different devices." },
  { label: "Launch.", text: "We take the site live and train your team to update it." },
  { label: "Support and growth.", text: "We stay available for updates and can help with SEO and marketing." },
];

const needs = [
  "Practice or hospital name, logo and brand colours",
  "Doctor details, qualifications and approved photos",
  "List of services, departments and treatments",
  "Timings, address and contact numbers",
  "Photos of your facility and equipment",
  "Packages, insurance and facility information",
  "Any registration or approval details you wish to display",
  "Content reviewed by a qualified doctor",
];

const mistakes = [
  { label: "Outdated information.", text: "Wrong timings or doctor availability harm trust." },
  { label: "Too much medical jargon.", text: "Patients need plain language." },
  { label: "Hard-to-find contact options.", text: "Phone numbers and appointment links should be visible on every page." },
  { label: "Stock photos only.", text: "Real photos of your team and facility feel more genuine." },
  { label: "Collecting too much private data.", text: "Keep forms simple and safe." },
  { label: "Making unrealistic claims.", text: "Avoid promises about cures or guaranteed results." },
  { label: "Ignoring mobile users.", text: "Most patients will visit on a phone." },
  { label: "No update plan.", text: "Assign someone to keep information current." },
];

const costFactors = [
  "Number of doctors, departments and pages",
  "Custom design versus a simpler layout",
  "Appointment, package or portal features",
  "Content writing and photography support",
  "Integrations with forms, WhatsApp or other tools",
  "Ongoing maintenance and updates",
];

const whyUs = [
  { label: "Local office.", text: "Visit us at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
  { label: "Experience.", text: "250+ projects, 270+ clients and a 4.7 out of 5 rating." },
  { label: "One team.", text: "Web development, UI/UX and digital marketing together." },
  { label: "Careful approach.", text: "Respect for patient privacy and responsible content." },
  { label: "Support after launch.", text: "Help is available when timings, doctors or services change." },
];

const faqs = [
  { q: "What should a healthcare website include?", a: "It should show services, doctors, timings, location, contact details and an easy way to request an appointment." },
  { q: "Can you build a website for a single clinic or doctor?", a: "Yes. We build compact, professional sites for clinics and individual doctors." },
  { q: "Can patients request appointments online?", a: "Yes. We add appointment request forms and call or WhatsApp buttons." },
  { q: "How do you protect patient information?", a: "We use secure connections, careful form handling, limited access and regular updates." },
  { q: "Will the website work on mobile phones?", a: "Yes. We design and test every site for phones, tablets and desktops." },
  { q: "Can I update doctor details and timings myself?", a: "Yes. We provide an easy admin panel and train your team." },
  { q: "Do you write the medical content?", a: "We can prepare content, and a qualified doctor should review it before publishing." },
  { q: "Can you help patients find my clinic on Google?", a: "Yes. We build SEO foundations and offer ongoing SEO and digital marketing." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, updates and help whenever you need them." },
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
              Web Development for Healthcare in Moradabad
            </h2>

            <p>
              When someone in the family falls ill, or when a person wants to
              plan a check-up, the first step is often an online search.
              Patients look for a doctor, a hospital or a clinic, read about
              services, check timings and decide whom to call. A healthcare
              website that is clear, fast and trustworthy helps them make that
              decision. A confusing or outdated one sends them elsewhere.
            </p>

            <p>
              Zentrix Infotech is a web development company in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. Our web development service for healthcare
              builds websites for hospitals, clinics, doctors, diagnostic labs
              and pharmacies that are simple for patients to use and easy for
              your team to manage.
            </p>

            <h3 className={h3Class}>What a Healthcare Website Must Do</h3>

            <p>
              A healthcare website carries more responsibility than most.
              Visitors may be worried, in a hurry or unfamiliar with medical
              terms. A good website:
            </p>

            <LabelList items={mustDo} />

            <h3 className={h3Class}>Types of Healthcare Websites We Build</h3>

            <LabelList items={siteTypes} />

            <h3 className={h3Class}>Features We Can Build</h3>

            <LabelList items={features} />

            <p>
              You do not need all of these. We help you choose features that
              suit your practice and budget.
            </p>

            <h3 className={h3Class}>Patient Privacy and Data Security</h3>

            <p>
              Healthcare websites often collect names, phone numbers and details
              about health concerns. This data needs care. We follow sensible
              security practices in every project:
            </p>

            <PlainList items={security} />

            <p>
              Please remember that a website form is not a place for detailed
              medical history. We recommend that forms collect only basic
              contact details and a short reason for the visit, and that
              treatment discussions happen directly between patient and doctor.
            </p>

            <p>
              If you plan a patient portal or report access, we will discuss
              security needs in detail and confirm what applies to your practice
              before building.
            </p>

            <h3 className={h3Class}>Accurate and Responsible Content</h3>

            <p>
              Health content must be correct and responsible. We recommend that:
            </p>

            <PlainList items={responsible} />

            <p>
              Rules for medical advertising and promotion are set by authorities
              such as the National Medical Commission and state medical
              councils, and they can change. We advise you to confirm current
              requirements for your practice and share the correct wording with
              us.
            </p>

            <h3 className={h3Class}>Design for Patients, Not Only for Looks</h3>

            <p>
              Healthcare design should feel calm, clean and clear. We focus on:
            </p>

            <LabelList items={design} />

            <h3 className={h3Class}>Speed and Mobile Experience</h3>

            <p>
              People often visit healthcare websites in a hurry. Slow pages and
              tiny buttons are frustrating. We keep pages light, size images
              properly and test on different phones and networks, so patients
              reach information quickly.
            </p>

            <h3 className={h3Class}>SEO for Healthcare Websites</h3>

            <p>
              Patients search for doctors, treatments and clinics by speciality
              and location. We prepare your website with:
            </p>

            <PlainList items={seo} />

            <p>
              Because health information matters greatly to people, search
              engines look for trustworthy and helpful content. We recommend
              doctor-reviewed pages and honest information. We do not promise
              specific rankings, but we build a strong foundation, and ongoing
              SEO can help you reach more local patients.
            </p>

            <h3 className={h3Class}>Our Healthcare Experience</h3>

            <p>
              Healthcare is part of our portfolio. Dr. C.P. Singh of Jigyasa
              Hospital shared that the website we built is clean, professional
              and makes appointment booking easy, and that marketing efforts led
              to a steady rise in patient enquiries through Google and social
              media. Oracle Eye Hospital appears among our clients. We also
              worked with Ahlawat Pharmacy, which told us that people now
              discover them through search and social ads. This experience helps
              us understand how patients search and what hospitals and clinics
              need from their websites.
            </p>

            <h3 className={h3Class}>Our Web Development Process</h3>

            <LabelList items={process} ordered />

            <p>Each stage ends with your approval.</p>

            <h3 className={h3Class}>What We Need From You</h3>

            <PlainList items={needs} />

            <p>
              If you are still preparing materials, we can guide you on what to
              collect first.
            </p>

            <h3 className={h3Class}>Common Healthcare Website Mistakes</h3>

            <LabelList items={mistakes} />

            <h3 className={h3Class}>What Affects the Cost</h3>

            <p>
              We quote after understanding your practice, because every website
              is different. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Share your needs and budget, and we will suggest a practical plan.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix in Moradabad</h3>

            <LabelList items={whyUs} />

            <p>
              Call{" "}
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
              </a>{" "}
              or email{" "}
              <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                info@zentrixinfotech.com
              </a>
              . Tell us about your practice and we will plan the right website.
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
              currentSlug="/moradabad/web-development-for-healthcare-moradabad"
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