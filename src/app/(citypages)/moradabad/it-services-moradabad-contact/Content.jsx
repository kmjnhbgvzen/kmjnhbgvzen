import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const shareItems = [
  { label: "Your business and what it does.", text: "One or two lines are enough." },
  {
    label: "The problem or goal.",
    text: "For example: &quot;Customers cannot find us online&quot;, &quot;We manage orders on paper&quot;, or &quot;We need an app for our dealers.&quot;",
  },
  {
    label: "What you already have.",
    text: "An existing website, software, social pages, or nothing yet.",
  },
  { label: "Your timeline.", text: "A rough date, or &quot;as soon as possible.&quot;" },
  {
    label: "Your budget range, if you have one.",
    text: "This helps us suggest a sensible starting point.",
  },
];

const steps = [
  { label: "Step 1: First response.", text: "We acknowledge your message and ask a few clarifying questions if needed." },
  { label: "Step 2: Discovery conversation.", text: "We talk through your business, your customers and your goals. This is a discussion, not a sales pitch." },
  { label: "Step 3: Recommendation.", text: "We suggest the services that fit your situation, and we say plainly if something is not needed yet." },
  { label: "Step 4: Proposal.", text: "You receive a written scope covering deliverables, timeline and commercial terms, so there are no surprises later." },
  { label: "Step 5: Kickoff.", text: "Once you approve, we plan the work, share milestones and start building." },
  { label: "Step 6: Delivery and support.", text: "We launch, train your team where needed, and stay available for support and improvements." },
];

const services = [
  { title: "Web Development", text: "Business websites, portals, e-commerce stores and web applications built for speed, security and ease of use. Our portfolio includes The Buyzaar Mart (retail and franchise platform), HerbsFox (organic herbs and spices marketplace), and Kamla Devi Group of Institutions (education)." },
  { title: "UI/UX Design", text: "Interfaces that are easy to understand and encourage people to take action. Good design reduces confusion, which usually means more enquiries and fewer abandoned visits." },
  { title: "Mobile App Development", text: "Native and cross-platform apps for iOS and Android, for businesses that want to serve customers, staff or dealers through a phone." },
  { title: "Custom Software Development", text: "Software that fits how your business really works: inventory, billing, CRM, dashboards, internal tools and workflow automation. Custom software is useful when off-the-shelf tools force you into workarounds." },
  { title: "Cloud Solutions", text: "Cloud setup, deployment and migration, so your systems are more reliable, scalable and secure than a single local machine or server." },
  { title: "Digital Marketing", text: "SEO, social media and paid campaigns that bring the right people to your business. Client feedback on our site mentions more enquiries, better local visibility and steady lead flow, including from Jigyasa Hospital, Ahlawat Pharmacy and Jai Balaji Bath and Tiles." },
];

const whyItems = [
  { label: "A local team you can actually reach.", text: "Our office is in Buddhi Vihar, and you can call, message or visit. You are not dealing with a distant ticketing system." },
  { label: "One partner for several needs.", text: "Website, software, app, cloud and marketing can be planned together, so the pieces fit." },
  { label: "Clear communication.", text: "We explain choices in plain language and put the scope in writing." },
  { label: "Proof you can check.", text: "Our portfolio and the client names on our homepage let you see the type of work we deliver. You can ask us for relevant examples and, where clients agree, references." },
  { label: "Long-term thinking.", text: "Our approach is built on trust, transparency and lasting value, not one-time handovers." },
];

const tips = [
  { label: "Write down your top three problems before the call.", text: "It keeps the conversation focused." },
  { label: "Gather examples of websites or apps you like.", text: "They make your taste clear faster than a long description." },
  { label: "Decide who approves.", text: "Having the decision-maker involved early speeds everything up." },
  { label: "Ask about maintenance.", text: "Find out what support is available after launch." },
  { label: "Ask what is in scope and what is not.", text: "It prevents misunderstandings later." },
];

const faqs = [
  { q: "How can I contact Zentrix Infotech in Moradabad?", a: "Call +91 72488 00839, WhatsApp +91 63970 36898, email info@zentrixinfotech.com, or use the contact form on our website." },
  { q: "Where is your Moradabad office?", a: "12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001. Please message us first to fix a meeting time." },
  { q: "Which IT services can I contact you about?", a: "Web development, UI/UX design, mobile apps, custom software, cloud solutions and digital marketing." },
  { q: "Is the first consultation free?", a: "Send us a message and we will confirm the details of the first conversation for your requirement." },
  { q: "How soon will you reply?", a: "We aim to respond promptly. For urgent matters, calling or WhatsApp is the fastest route." },
  { q: "What should I prepare before contacting you?", a: "A short description of your business, your main problem or goal, your timeline and, if possible, a budget range." },
  { q: "Do you serve businesses outside Moradabad?", a: "Yes. We work with clients across India, and our homepage also lists a Ghaziabad office." },
  { q: "Can I WhatsApp my requirements?", a: "Yes. WhatsApp is ideal for sharing screenshots, links and short briefs." },
  { q: "Will I get a written proposal?", a: "Yes. After discussing your needs, we share the scope, timeline and terms in writing." },
  { q: "Do you offer support after launch?", a: "Yes. Ask us about maintenance and support options when you discuss your project." },
];

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              IT Services Moradabad Contact: Talk to Zentrix Infotech Today
            </h1>

            <p>
              If your business in Moradabad needs a new website, custom
              software, a mobile app, cloud setup or digital marketing, the
              first step is a simple conversation. This page tells you exactly
              how to contact Zentrix Infotech, what to prepare, what happens
              after you reach out, and which IT services we can help with.
            </p>

            <p>
              We are a Moradabad-based IT company with a team of technologists
              who solve real business problems. Our homepage shows a 4.7/5
              client rating, 250+ projects and 270+ clients. Behind those
              numbers is a straightforward way of working: listen first,
              explain clearly, and build what the business actually needs.
            </p>

            <h3 className={h3Class}>How to Contact Zentrix Infotech in Moradabad</h3>

            <p>You can reach us in whichever way suits you best.</p>

            <ul className={ulClass}>
              <li>
                <strong>Call us:</strong>{" "}
                <a href="tel:+917248800839" className={linkClass}>
                  +91 72488 00839
                </a>{" "}
                or{" "}
                <a href="tel:+916397036898" className={linkClass}>
                  +91 63970 36898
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
              <li>
                <strong>Moradabad office:</strong> 12/11, Buddhi Vihar Phase 2,
                Moradabad, Uttar Pradesh 244001
              </li>
              <li>
                <strong>Contact form:</strong>{" "}
                <a
                  href="https://www.zentrixinfotech.com/contact-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  https://www.zentrixinfotech.com/contact-us
                </a>
              </li>
            </ul>

            <p>
              Calling suits urgent questions or a quick discussion. WhatsApp is
              handy for sharing screenshots, links and short requirements. Email
              works well when you want to send a detailed brief or documents. If
              you would rather meet in person, send a message first so we can
              fix a time at the Buddhi Vihar office. We also list an office in
              Ghaziabad, which helps when your business spans Delhi NCR.
            </p>

            <h3 className={h3Class}>What to Share When You Contact Us</h3>

            <p>
              You do not need technical language. A few simple details help us
              respond with something useful instead of a generic reply.
            </p>

            <ul className={ulClass}>
              {shareItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>{" "}
                  <span dangerouslySetInnerHTML={{ __html: item.text }} />
                </li>
              ))}
            </ul>

            <p>
              If you are unsure about any of these, say so. Part of our job is
              helping you work out what you need.
            </p>

            <h3 className={h3Class}>What Happens After You Contact Us</h3>

            <p>Clear communication matters, so here is the usual flow.</p>

            <ul className={ulClass}>
              {steps.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>IT Services You Can Contact Us About</h3>

            <p>
              Zentrix Infotech brings six core services under one roof, so you
              do not need to coordinate several vendors.
            </p>

            {services.map((item) => (
              <div key={item.title} className="space-y-2">
                <h4 className={h4Class}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>Who Usually Contacts Us from Moradabad</h3>

            <p>
              Moradabad has a varied business landscape, and IT needs differ by
              sector.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses</strong> often need
                a professional catalogue website, enquiry forms for overseas
                buyers, and search visibility. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                covers this in detail.
              </li>
              <li>
                <strong>Manufacturers and traders</strong> usually want
                software to track orders, stock and payments, or a simple
                dashboard that replaces spreadsheets.
              </li>
              <li>
                <strong>Hospitals, clinics and pharmacies</strong> look for
                appointment-friendly websites and local search presence. Dr.
                C.P. Singh of Jigyasa Hospital describes the website as clean
                and professional, with easier appointment booking.
              </li>
              <li>
                <strong>Schools and colleges</strong> need information-rich
                websites for students, parents and faculty. Our work for KDEDU
                reflects this.
              </li>
              <li>
                <strong>Retail and service businesses</strong> want online
                ordering, brand visibility and a way to turn local searchers
                into customers.
              </li>
              <li>
                <strong>Startups and first-time founders</strong> need guidance
                on what to build first, which is where a short consultation is
                most valuable.
              </li>
            </ul>

            <h3 className={h3Class}>Why Businesses Choose to Contact Us</h3>

            <ul className={ulClass}>
              {whyItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Tips for Getting the Most from Your First Call</h3>

            <ul className={ulClass}>
              {tips.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <h3 className={h3Class}>Existing Customers and Support Requests</h3>

            <p>
              Already working with us? Contact us on the same numbers and email,
              and mention your project or website name so we can route your
              request quickly. Our site also has a support page at{" "}
              <a
                href="https://www.zentrixinfotech.com/support"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                https://www.zentrixinfotech.com/support
              </a>{" "}
              for service-related queries.
            </p>

            <h3 className={h3Class}>Hiring and Partnerships</h3>

            <p>
              If you are a developer, designer or marketer interested in joining
              the team, visit the careers page at{" "}
              <a
                href="https://www.zentrixinfotech.com/careers"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                https://www.zentrixinfotech.com/careers
              </a>
              . Agencies and businesses interested in collaboration can email us
              with a short introduction and what you have in mind.
            </p>

            <h3 className={h3Class}>A Note on Privacy</h3>

            <p>
              When you share business details with us, they are used to respond
              to your enquiry and prepare recommendations. You can read our
              Privacy Policy on the website for more information about how data
              is handled.
            </p>

            <h3 className={h3Class}>Ready to Talk?</h3>

            <p>
              If you are searching for IT services in Moradabad and want a
              direct, honest conversation, contact Zentrix Infotech today. Call{" "}
              <a href="tel:+917248800839" className={linkClass}>
                +91 72488 00839
              </a>
              , WhatsApp{" "}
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
              . Tell us what you want to achieve, and we will help you work out
              the right next step.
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
              currentSlug="/it-services-moradabad-contact"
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