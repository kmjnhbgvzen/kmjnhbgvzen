import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const parentJourney = [
  { label: "Discover.", text: "A parent searches on Google for schools near me, the best school in a locality or a specific board and class." },
  { label: "Compare.", text: "They open several school websites and social pages, and compare facilities, fees, teachers, results and location." },
  { label: "Trust.", text: "They look for proof, such as photos of real classrooms, activities, achievements, parent reviews and clear information about admissions." },
  { label: "Enquire.", text: "They call, send a WhatsApp message, fill out an enquiry form or visit the campus." },
  { label: "Decide.", text: "The experience during the enquiry and visit often decides the outcome, including how quickly and politely the school responds." },
];

const serviceBlocks = [
  { title: "School Website Design and Development", text: "Your website is your digital front gate. We design clear, fast, mobile-friendly websites with pages for admissions, academics, facilities, activities, faculty, fees information, gallery, events, contact details and an enquiry form. Our education client described their website as informative and easy for students and faculty to access essential resources." },
  { title: "Search Engine Optimization (SEO)", text: "We help parents find your school when they search for schools in Moradabad and nearby localities. This covers keywords in English, Hindi and Hinglish, admission pages, board and class pages, local search signals and technical health of the website. SEO builds over time, and we make no ranking promises." },
  { title: "Google Business Profile and Local Search", text: "An accurate profile with correct address, phone number, timings, photos, posts and reviews helps parents find you on Google Search and Maps and call or get directions in one tap." },
  { title: "Social Media Marketing", text: "We plan content for platforms such as Facebook and Instagram, including student achievements, events, activities, announcements, teacher introductions and campus life. We handle student and parent privacy carefully and use photos and videos of children only with proper parental permission." },
  { title: "Admission Campaigns and Paid Ads", text: "Search and social ads can bring enquiries during admission season. We set up targeting by location, parent audience and interests, then send clicks to a dedicated admission page with a short enquiry form. Our shooting institute client told us that targeted ads helped their grand opening and continue to bring student enquiries through Instagram and Google." },
  { title: "Content Marketing", text: "Helpful articles and guides about admissions, preparing a child for school, study habits, board exams and parenting build trust and help your website appear for more searches." },
  { title: "Reputation and Review Management", text: "We help you create a polite, simple process to invite parents to share feedback, and respond professionally to reviews, without revealing any student information." },
  { title: "Enquiry Tracking and Reporting", text: "We track calls, forms, WhatsApp messages and website actions, and show you which sources bring serious admission enquiries." },
];

const calendar = [
  { label: "Before the admission season:", text: "update the website, refresh photos, review the Google profile, prepare the admission page and plan campaigns." },
  { label: "During admission season:", text: "run search and social ads, post regularly, respond fast to enquiries and promote open days or campus visits." },
  { label: "After results:", text: "celebrate student achievements, share success stories with permission and update the website with results information you are authorised to publish." },
  { label: "During the academic year:", text: "share activities, events, competitions, celebrations and parent updates to keep the community active." },
  { label: "Before the next cycle:", text: "review what worked, check enquiry data, collect parent feedback and plan improvements." },
];

const websiteChecklist = [
  "A clear admissions process, with steps, dates and contact details",
  "Honest information about classes, boards and facilities",
  "Real photos and videos of classrooms, labs, playgrounds and activities",
  "Teacher and leadership introductions",
  "Safety, transport and facility information",
  "Achievements, events and campus life",
  "Easy contact options, such as call, WhatsApp, form and map",
  "A fast, mobile-friendly design, since many parents browse on their phones",
];

const enquirySteps = [
  "Reply quickly and politely to calls, forms and messages.",
  "Use a short script covering the name of the parent, the class of the child, the main questions and the next step.",
  "Offer a campus visit or a call with the admissions team.",
  "Record the enquiry source, such as Google, Instagram, referral or hoarding.",
  "Follow up respectfully with parents who showed interest.",
  "Review enquiry numbers weekly during the admission season.",
];

const safetyPractices = [
  "Take written consent from parents before publishing the photo, video or name of a child",
  "Avoid sharing sensitive student details, such as full addresses or contact information",
  "Be careful with photos that show uniforms, school gate details and timings together",
  "Keep comments moderated on social media",
  "Choose content that celebrates activity and achievement without pressure or comparison",
  "Remove content promptly if a parent asks",
];

const process = [
  { label: "Discovery.", text: "We understand your school, your board, your classes, your locality and your goals." },
  { label: "Audit.", text: "We review your website, Google profile, social pages, reviews and any running ads." },
  { label: "Strategy.", text: "We decide priorities, such as a website upgrade, admission campaign, local search or social content." },
  { label: "Foundation.", text: "We build or improve the website pages, listings and tracking." },
  { label: "Launch.", text: "We start content, search work and campaigns in stages ahead of admission season." },
  { label: "Coordinate.", text: "We work with your admissions coordinator for approvals and updates." },
  { label: "Report and improve.", text: "You receive a clear report, and we adjust based on real enquiry data." },
];

const costFactors = [
  "The condition of your current website and listings",
  "The number of pages and features needed",
  "The amount of content, photography and creative design",
  "Whether you run paid campaigns, since ad spend is separate from service fees",
  "The level of competition in your area",
  "Reporting and coordination needs",
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Education experience:", text: "we have built an education platform for an institution group and run campaigns for a training institute." },
  { label: "Website and marketing together:", text: "we build the website and run the marketing, so there are fewer gaps between design, development and campaigns." },
  { label: "A Moradabad team:", text: "we understand local parents, localities and admission seasons." },
  { label: "Responsible communication:", text: "we are careful with content involving children and avoid exaggerated claims." },
  { label: "Honest expectations:", text: "we do not guarantee admission numbers or rankings. We promise careful work, clear tracking and steady improvement." },
];

const mistakes = [
  "Starting ads only after admissions are already under pressure",
  "Using a slow or outdated website",
  "Publishing photos of children without parental permission",
  "Making claims about results or rankings that you cannot support",
  "Leaving calls and messages unanswered during busy periods",
  "Ignoring reviews and parent feedback",
  "Not tracking where enquiries come from",
  "Posting only during admission season and disappearing for the rest of the year",
];

const faqs = [
  { q: "What is digital marketing for schools?", a: "It uses your website, search, Google profile, social media, content and ads to help parents find and trust your school." },
  { q: "When should a school start marketing for admissions?", a: "Start a few months before admission season, so your website, listings and content are ready." },
  { q: "Do schools really need a website?", a: "Yes. Parents check websites to compare schools, so a clear, mobile-friendly site builds trust." },
  { q: "Are ads useful for school admissions?", a: "Yes. Search and social ads can bring admission enquiries during busy periods when combined with a strong admission page." },
  { q: "Can you guarantee admissions?", a: "No. We cannot guarantee admission numbers or rankings. We focus on visibility, trust and clear tracking." },
  { q: "Do you use student photos?", a: "Only with written parental consent, and we protect the privacy of children." },
  { q: "How much does school digital marketing cost?", a: "Cost depends on website needs, content and ad spend. Share your goals for a clear proposal." },
  { q: "How soon will I see results?", a: "Ads can bring enquiries sooner. SEO and content build over months. We set realistic expectations after an audit." },
  { q: "Can you manage our school social media?", a: "Yes. We plan content, design posts, manage engagement and report results." },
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
              Digital Marketing for Schools in Moradabad
            </h2>

            <p>
              Choosing a school is one of the biggest decisions a family makes.
              Parents in Moradabad now begin that decision online. They search for
              schools near them, check websites, read reviews, look at photos, ask
              in family groups and compare fees, facilities and teaching quality
              before they ever walk through the gate. If your school is easy to
              find and clear about what it offers, you are far more likely to be
              on the shortlist.
            </p>

            <p>
              Zentrix Infotech provides digital marketing for schools in
              Moradabad. We help schools build a strong website, improve search
              visibility, run a trusted social media presence, manage admission
              campaigns and track every enquiry. Our office is at 12/11, Buddhi
              Vihar Phase 2, Moradabad, so we can meet your management team in
              person.
            </p>

            <h3 className={h3Class}>How Parents Choose a School Today</h3>

            <p>
              Understanding the parent journey is the key to good school
              marketing. Most families move through five stages.
            </p>

            <ol className={olClass}>
              {parentJourney.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <p>
              Digital marketing should support every one of these stages, not only
              the first.
            </p>

            <h3 className={h3Class}>Our Digital Marketing Services for Schools</h3>

            <p>
              Zentrix Infotech combines web development, UI/UX design, SEO, social
              media, paid ads and content, so your school marketing rests on a
              website that works. Our portfolio includes an education platform for
              a group of institutions offering learning from kindergarten to
              degree level, and our clients include training institutes that
              receive student enquiries through Instagram and Google.
            </p>

            <TitledBlocks items={serviceBlocks} />

            <h3 className={h3Class}>A Digital Calendar for the School Year</h3>

            <p>
              Schools run on a yearly cycle, and marketing works best when it
              follows that rhythm.
            </p>

            <LabelList items={calendar} />

            <p>
              Starting a few months ahead of admissions gives you time to build
              trust before parents begin comparing.
            </p>

            <h3 className={h3Class}>What Parents Look for on a School Website</h3>

            <PlainList items={websiteChecklist} />

            <p>
              If any of these is missing, you may be losing enquiries without
              knowing it.
            </p>

            <h3 className={h3Class}>Handling Admission Enquiries Well</h3>

            <p>
              Marketing brings the enquiry. What happens next decides the
              admission.
            </p>

            <ol className={olClass}>
              {enquirySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p>
              WhatsApp can be a convenient channel for follow-up, as long as
              parents have agreed to receive messages.
            </p>

            <h3 className={h3Class}>Child Safety and Privacy in School Marketing</h3>

            <p>
              Schools carry extra responsibility when they share content online.
              We recommend these basic practices:
            </p>

            <PlainList items={safetyPractices} />

            <p>
              These habits protect children and also strengthen parent trust.
            </p>

            <h3 className={h3Class}>Our School Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>What Affects the Cost of School Digital Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Starting with the foundations and the admission campaign, then
              building through the year, is usually more effective than a single
              burst of activity.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common School Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your School Marketing in Moradabad</h3>

            <p>
              Tell us about your school, your classes and what you want to
              improve, whether that is admissions, awareness or a better website.
              We will suggest a practical first step.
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
                  to discuss the goals of your school.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/digital-marketing-for-schools-in-moradabad"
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