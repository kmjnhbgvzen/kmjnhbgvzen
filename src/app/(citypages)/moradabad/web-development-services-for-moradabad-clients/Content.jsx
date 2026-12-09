import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const clientGroups = [
  "Exporters and manufacturers who want buyers to find and trust them online",
  "Traders, dealers and retailers who want a catalogue and more local and regional customers",
  "Hospitals, clinics and doctors who want patients to find them and book appointments easily",
  "Schools, colleges and coaching centres who want an informative site for parents and students",
  "Restaurants, bakeries and food brands who want menus, ordering and bookings online",
  "Real estate and construction companies who want project pages and enquiry forms",
  "Service businesses and professionals who want a credible, simple online presence",
  "Startups who want a first version of a product or platform",
];

const serviceBlocks = [
  { title: "Business Websites", text: "Professional sites that explain who you are, what you offer and how to contact you. Typical pages include home, about, services or products, gallery, testimonials, blog and contact." },
  { title: "E-commerce Websites", text: "Online stores with product catalogues, search, filters, carts, checkout and order management. Our portfolio includes e-commerce and retail platforms such as a multi-category retail franchise marketplace and an online herbs and spices store." },
  { title: "Catalogue and Enquiry Websites", text: "For businesses that sell through enquiries, such as exporters and dealers, we build product catalogues with request-for-quotation forms and clear contact options." },
  { title: "Web Applications and Portals", text: "Custom tools such as booking systems, customer portals, dashboards, admin panels and internal management systems that fit your way of working." },
  { title: "Website Redesign", text: "A fresh, faster, easier-to-use version of an existing site, with content and structure improved based on what your visitors actually need." },
  { title: "Landing Pages", text: "Focused pages for campaigns, launches, admissions, events or product promotions, designed to turn visitors into enquiries." },
  { title: "UI/UX Design", text: "Layouts and user flows planned around how real visitors browse, compare and decide, reviewed with you before development begins." },
  { title: "SEO-Ready Development", text: "Clean structure, fast loading, mobile-friendly layouts and proper page setup, so your website is ready for search visibility from day one. SEO results take time, and we make no ranking promises." },
  { title: "Hosting, Cloud and Maintenance Support", text: "We help you set up reliable hosting and discuss ongoing maintenance, updates and security so your site stays healthy after launch." },
];

const projectSteps = [
  { title: "Step 1: Discovery Call or Meeting", text: "We talk about your business, your customers, your goals and any sites you like or dislike. You can meet us at our Moradabad office, or we can talk by phone or video." },
  { title: "Step 2: Scope and Plan", text: "We agree the pages, features, content needs, timeline and next steps in writing. This prevents misunderstandings later." },
  { title: "Step 3: Design and Structure", text: "We plan the site structure and design the key pages. You review the design before development starts, which is the cheapest time to make changes." },
  { title: "Step 4: Development", text: "Our developers build the approved design, including forms, product pages, integrations and any custom features." },
  { title: "Step 5: Content and Review", text: "Text, photos, product details and videos are added. You review the site on desktop and mobile and share feedback." },
  { title: "Step 6: Testing", text: "We test the site on different devices and browsers, check forms and links, and fix issues before launch." },
  { title: "Step 7: Launch", text: "The site goes live on your domain. We check that everything works after launch and confirm tracking is in place." },
  { title: "Step 8: Handover and Support", text: "We share the details you need, explain how to update content and discuss support, maintenance and next steps." },
];

const needFromYou = [
  "Your logo and brand colours, if you have them",
  "A short description of your business and services",
  "Product or service details, with clear photos",
  "Real photos of your team, workplace, shop or factory",
  "Customer testimonials, with permission to publish",
  "Contact details, address and map location",
  "Any certifications or achievements you genuinely hold",
  "A person on your side who can approve work and answer questions",
];

const features = [
  "Mobile-friendly design that works well on phones",
  "WhatsApp and click-to-call buttons",
  "Enquiry and quotation request forms",
  "Product catalogues with categories and filters",
  "Online ordering and payment, where your business needs it",
  "Appointment and booking forms",
  "Photo and video galleries",
  "Hindi and English content, where your customers prefer it",
  "A blog for news, guides and updates",
  "An admin area to update content without technical help",
  "Google Maps and Google Business Profile links",
  "Fast loading and secure pages",
];

const localBenefits = [
  { label: "Face-to-face meetings:", text: "it is easier to explain your business and review work in person." },
  { label: "Local understanding:", text: "we know the markets, customers and seasons of the city." },
  { label: "Faster communication:", text: "quick calls and visits help resolve questions early." },
  { label: "Accountability:", text: "you know where to find us after the website goes live." },
];

const whyUs = [
  { label: "Wide experience:", text: "a 4.7 out of 5 rating, 250+ projects and 270+ clients are shown on our homepage." },
  { label: "Everything under one roof:", text: "web development, UI/UX design, mobile apps, software, cloud and digital marketing are available together." },
  { label: "A clear process:", text: "you see designs before development and get regular updates." },
  { label: "Plain-language communication:", text: "we explain choices simply and avoid unnecessary jargon." },
  { label: "Business-minded approach:", text: "we ask what your website should achieve, not just how it should look." },
  { label: "Honest expectations:", text: "we do not promise rankings or guaranteed sales. We promise careful work, clear communication and steady support." },
];

const costFactors = [
  "The number of pages and the complexity of the layout",
  "Custom design versus a simpler layout",
  "E-commerce, booking, portal or other custom features",
  "The amount of content, photography and writing support needed",
  "Integrations such as payments, maps and messaging",
  "Hosting, domain and third-party charges",
  "Ongoing maintenance and support",
];

const mistakes = [
  "Choosing only on the lowest price without checking examples",
  "Starting without clear goals or a content plan",
  "Skipping the design review before development",
  "Using poor-quality or stock photos for everything",
  "Ignoring how the site looks on phones",
  "Forgetting to confirm who owns the domain, hosting and code",
  "Launching without tracking or basic search setup",
  "Leaving the site without updates or maintenance",
];

const faqs = [
  { q: "What web development services do you offer in Moradabad?", a: "We build business websites, e-commerce stores, catalogue sites, web applications, landing pages and redesigns." },
  { q: "Can I meet your team in person?", a: "Yes. Our office is in Buddhi Vihar Phase 2, Moradabad. We also work by phone and video." },
  { q: "How long does a website take?", a: "It depends on size and content readiness. We confirm a timeline after agreeing the scope." },
  { q: "How much does a website cost?", a: "Cost depends on pages, features and content needs. Share your requirements for a clear written estimate." },
  { q: "What do I need to provide?", a: "Your logo, business details, photos, product or service information and a person to approve work." },
  { q: "Will my website work on mobile phones?", a: "Yes. We design and test for phones, tablets and desktops." },
  { q: "Can I update the website myself?", a: "Yes, where your project includes an admin area. We explain how to update content at handover." },
  { q: "Do you provide support after launch?", a: "We discuss maintenance and support at the start, so the plan is clear before launch." },
  { q: "Will you help my website appear on Google?", a: "We build SEO-ready sites and offer SEO services. We cannot guarantee rankings." },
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

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Web Development Services for Moradabad Clients
            </h2>

            <p>
              A website is often the first place a customer meets your business.
              It may be a buyer in another country checking your product range, a
              patient looking for the timings of a doctor, a parent comparing
              schools or a shopper deciding whether to order. For businesses in
              Moradabad, a good website turns that first meeting into trust, and
              trust into enquiries and orders.
            </p>

            <p>
              Zentrix Infotech provides web development services for Moradabad
              clients, from simple business websites to e-commerce stores and
              custom web applications. This page explains what we build, how a
              project works from first call to launch and what we need from you
              along the way, so you know exactly what to expect. Our office is at
              12/11, Buddhi Vihar Phase 2, Moradabad, so you can meet the team
              building your website.
            </p>

            <h3 className={h3Class}>Who Our Moradabad Clients Are</h3>

            <p>
              Our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+
              clients across many industries. In Moradabad, the businesses that
              approach a web development partner usually fall into a few groups.
            </p>

            <PlainList items={clientGroups} />

            <p>
              Each group has different needs, so we begin with your goals, not
              with a template.
            </p>

            <h3 className={h3Class}>Our Web Development Services</h3>

            <p>
              Zentrix Infotech offers custom websites and web applications
              designed for performance and a smooth user experience, supported by
              UI/UX design, SEO, software development, cloud solutions and digital
              marketing.
            </p>

            {serviceBlocks.map((block) => (
              <div key={block.title} className="space-y-3">
                <h4 className={h4Class}>{block.title}</h4>
                <p>{block.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>How a Website Project Works With Us</h3>

            <p>
              Many clients are worried about the unknown. How long will it take?
              What will you ask me for? Who will I talk to? Here is a clear
              picture of how we work.
            </p>

            {projectSteps.map((step) => (
              <div key={step.title} className="space-y-3">
                <h4 className={h4Class}>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            ))}

            <h3 className={h3Class}>What We Need From You</h3>

            <p>
              A website goes faster when the content is ready. Most projects need
              the following.
            </p>

            <PlainList items={needFromYou} />

            <p>
              If you do not have all of this, we can guide you on what to prepare
              and what can be added after launch.
            </p>

            <h3 className={h3Class}>Features Moradabad Clients Often Ask For</h3>

            <PlainList items={features} />

            <h3 className={h3Class}>Examples of Our Work</h3>

            <p>
              Our portfolio shows the range of websites we build. It includes a
              retail franchise platform, a wedding and event design company,
              luxury interior design studios, an education platform for a group of
              institutions and an online marketplace for organic herbs and spices.
              Clients have described our websites as modern, professional, easy to
              navigate and simple to use, and one wedding design client said their
              site showcases their projects well and helped bring more client
              enquiries.
            </p>

            <p>
              We encourage you to visit our portfolio page and ask for examples
              relevant to your industry.
            </p>

            <h3 className={h3Class}>
              Why Work With a Local Web Development Team
            </h3>

            <p>Choosing a team in your own city has practical benefits.</p>

            <LabelList items={localBenefits} />

            <p>
              We also work with clients remotely, including in other cities, using
              calls, video meetings and shared reviews.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>What Affects the Cost of a Website</h3>

            <p>
              Every project is different, so we prefer to quote after
              understanding your needs. The main factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              A clear written scope and a phased plan help you start with what
              matters most and add features later.
            </p>

            <h3 className={h3Class}>
              Common Mistakes to Avoid When Building a Website
            </h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Website Project in Moradabad</h3>

            <p>
              Tell us about your business, your customers and what you want your
              website to do. We will suggest a practical plan and a clear next
              step.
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
                  to discuss your project.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/web-development-services-for-moradabad-clients"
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