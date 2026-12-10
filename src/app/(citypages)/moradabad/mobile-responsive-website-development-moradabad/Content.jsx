import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const faqs = [
  {
    q: "What is a mobile responsive website?",
    a: "It is a website that adjusts its layout to fit phones, tablets and desktops automatically.",
  },
  {
    q: "Why do I need a responsive website?",
    a: "Most visitors use phones, and a site that works well on mobile gets more calls, enquiries and orders.",
  },
  {
    q: "Do I need a separate mobile website?",
    a: "No. One responsive website works on all devices and is easier to manage.",
  },
  {
    q: "Can you make my old website mobile friendly?",
    a: "Yes. We review it and either adjust or redesign it so it works well on all screens.",
  },
  {
    q: "Will a responsive site load fast?",
    a: "We optimise images and structure for speed and test on mobile networks.",
  },
  {
    q: "Can I add call and WhatsApp buttons?",
    a: "Yes. We add one-tap call and WhatsApp buttons for mobile visitors.",
  },
  {
    q: "Do you build responsive ecommerce stores?",
    a: "Yes. We build stores with product pages, carts and checkout that work well on phones.",
  },
  {
    q: "Will you test on different devices?",
    a: "Yes. We test on common screen sizes and browsers before launch.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer maintenance, updates and help whenever you need them.",
  },
];

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Mobile Responsive Website Development in Moradabad
            </h2>

            <p>
              Think about how you search when you want something quickly. You
              probably reach for your phone. Your customers do the same. They
              look for a shop, a doctor, a service or a product while
              travelling, waiting or sitting at home, and they expect the
              website to open quickly and look right on a small screen. If the
              text is tiny, the buttons are hard to tap or the page does not
              fit, they leave within seconds.
            </p>

            <p>
              Zentrix Infotech is a web development company in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. Our mobile responsive website development
              service builds sites that adjust smoothly to phones, tablets and
              desktops, so every visitor gets a comfortable experience.
            </p>

            <h3 className={h3Class}>What Is a Responsive Website?</h3>

            <p>
              A responsive website automatically adapts its layout to the screen
              it is shown on. On a large desktop monitor, you may see several
              columns, big images and a full menu. On a phone, the same content
              stacks into one column, the menu becomes compact and the buttons
              grow large enough to tap with a thumb.
            </p>

            <p>
              You do not need separate websites for different devices. One
              well-built responsive website serves everyone, which also makes it
              easier to update and maintain.
            </p>

            <h3 className={h3Class}>
              Why Mobile Responsiveness Matters for Moradabad Businesses
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Most visitors use phones.</strong> Many people in India
                browse mainly on mobile, so your website must work there first.
              </li>
              <li>
                <strong>First impressions are quick.</strong> A site that looks
                broken on a phone can make your business look careless.
              </li>
              <li>
                <strong>Contact becomes easier.</strong> Tap-to-call and
                WhatsApp buttons let customers reach you instantly.
              </li>
              <li>
                <strong>Search engines care.</strong> Search engines favour
                websites that work well on mobile and load quickly.
              </li>
              <li>
                <strong>Better enquiries and sales.</strong> When pages are
                comfortable to use, more visitors fill in forms, place orders
                and call.
              </li>
              <li>
                <strong>One site is easier to manage.</strong> You update
                content once, and it appears correctly everywhere.
              </li>
            </ul>

            <h3 className={h3Class}>
              Responsive, Separate Mobile Site or App?
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Responsive website.</strong> One site that adapts to
                every screen. This is the best choice for most businesses
                because it is cost-effective, easy to maintain and works for
                search.
              </li>
              <li>
                <strong>Separate mobile site.</strong> A second version just for
                phones. It means double the work to update and is rarely
                recommended today.
              </li>
              <li>
                <strong>Mobile app.</strong> A dedicated application installed
                on a phone. It suits businesses that need frequent use,
                notifications or device features, such as delivery, booking or
                membership services. We build native and cross-platform apps for
                iOS and Android when your business needs one.
              </li>
            </ul>

            <p>
              For many Moradabad businesses, a responsive website is the right
              starting point. An app can follow when the business is ready.
            </p>

            <h3 className={h3Class}>
              Our Mobile Responsive Development Services
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Responsive business websites.</strong> Professional
                sites for companies, shops, clinics, institutes and service
                providers.
              </li>
              <li>
                <strong>Responsive ecommerce stores.</strong> Online stores with
                product pages, carts and checkout that work well on phones.
              </li>
              <li>
                <strong>Responsive landing pages.</strong> Mobile-ready pages
                for ads, offers and launches.
              </li>
              <li>
                <strong>Responsive redesign.</strong> Making an old,
                desktop-only website work properly on all devices.
              </li>
              <li>
                <strong>Web applications.</strong> Dashboards, portals and
                booking tools that adapt to different screens.
              </li>
              <li>
                <strong>UI/UX design.</strong> Layouts and user journeys
                planned for small screens first.
              </li>
              <li>
                <strong>Speed and mobile optimisation.</strong> Reducing page
                weight and delays so pages load quickly on mobile networks.
              </li>
              <li>
                <strong>Testing across devices.</strong> Checking the site on
                different screen sizes and browsers.
              </li>
              <li>
                <strong>Maintenance and support.</strong> Keeping the site
                healthy as devices and browsers change.
              </li>
            </ul>

            <h3 className={h3Class}>How We Design for Mobile First</h3>

            <p>
              Mobile first means we plan the phone experience before the desktop
              one. It forces clear thinking about what visitors really need. Our
              approach includes:
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Simple, clear content.</strong> Short headings, brief
                paragraphs and focused messages that are easy to read on a small
                screen.
              </li>
              <li>
                <strong>Thumb-friendly buttons.</strong> Buttons and links large
                enough to tap without mistakes, placed where a thumb can reach
                them.
              </li>
              <li>
                <strong>Readable text.</strong> Comfortable font sizes and good
                contrast, so visitors do not need to zoom.
              </li>
              <li>
                <strong>Compact navigation.</strong> A simple menu that opens
                easily and shows the important pages first.
              </li>
              <li>
                <strong>Tap-to-call and WhatsApp buttons.</strong> One tap to
                call or message, always within reach.
              </li>
              <li>
                <strong>Short forms.</strong> Fewer fields and the right
                keyboard type for phone numbers and email addresses.
              </li>
              <li>
                <strong>Images that adapt.</strong> Pictures that scale to the
                screen and are sized to load quickly.
              </li>
              <li>
                <strong>No sideways scrolling.</strong> Content fits within the
                screen width.
              </li>
              <li>
                <strong>Clear calls to action.</strong> Each page shows the next
                step, such as Call Now, Get a Quote or Order Now.
              </li>
            </ul>

            <h3 className={h3Class}>Speed on Mobile Networks</h3>

            <p>
              Many visitors use mobile data, and connections vary. A page that
              feels fast on office Wi-Fi can feel slow on a weaker signal. We
              keep pages light by:
            </p>

            <ul className={ulClass}>
              <li>Sizing and compressing images properly</li>
              <li>Loading only what each page needs</li>
              <li>Keeping layouts and scripts clean</li>
              <li>Avoiding heavy effects that do not help the visitor</li>
              <li>Testing on slower connections</li>
            </ul>

            <p>
              Fast pages keep visitors engaged and support your search
              visibility.
            </p>

            <h3 className={h3Class}>Testing Across Screens and Browsers</h3>

            <p>
              People use many different phones, tablets and browsers. Before
              launch, we test your website on a range of screen sizes and common
              browsers, and we check:
            </p>

            <ul className={ulClass}>
              <li>Layout and text on small and large screens</li>
              <li>Menus and buttons</li>
              <li>Forms and enquiry flows</li>
              <li>Image display and loading</li>
              <li>Checkout steps for ecommerce stores</li>
              <li>Behaviour when the phone is turned sideways</li>
              <li>Page speed and basic security</li>
            </ul>

            <p>
              No one can test every device in the world, so we focus on the
              screens and browsers your customers are most likely to use.
            </p>

            <h3 className={h3Class}>
              Responsive Websites for Different Businesses
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and manufacturers.</strong> Catalogues and
                quote forms that buyers can use comfortably from a phone or
                tablet.
              </li>
              <li>
                <strong>Hospitals and clinics.</strong> Clear doctor and service
                pages, with call and appointment buttons for patients in a
                hurry.
              </li>
              <li>
                <strong>Schools and institutes.</strong> Admission details and
                notices that parents can read easily on a phone.
              </li>
              <li>
                <strong>Retailers and ecommerce sellers.</strong> Product pages
                and checkout that work smoothly for mobile shoppers.
              </li>
              <li>
                <strong>Restaurants and food brands.</strong> Menus, photos and
                ordering options that load quickly on a phone.
              </li>
              <li>
                <strong>Interior, wedding and event businesses.</strong> Image
                galleries that look great and load properly on every screen.
              </li>
              <li>
                <strong>Real estate and service businesses.</strong> Project
                pages, maps and enquiry forms that work well on mobile.
              </li>
              <li>
                <strong>Startups.</strong> A modern, mobile-ready first website
                that builds credibility.
              </li>
            </ul>

            <h3 className={h3Class}>Our Experience</h3>

            <p>
              Our portfolio shows the range of websites we have built. The
              Buyzaar Mart is a retail franchise platform with a multi-category
              online store and delivery management. PS Decor presents wedding
              and event design. Vasterior and Alluring Glimpses showcase
              interior design studios. KDEDU serves an education group, and
              HerbsFox sells herbs, spices and wellness products online. Clients
              such as Morning Bites and Southern Palate have shared that their
              sites are easy for customers to browse and order from. We invite
              you to open these websites on your own phone and judge the
              experience yourself.
            </p>

            <h3 className={h3Class}>Our Responsive Development Process</h3>

            <ol className={olClass}>
              <li>
                <strong>Discovery.</strong> We learn about your business,
                customers and how they are likely to visit.
              </li>
              <li>
                <strong>Plan and quote.</strong> We list pages, features and
                timeline, and share a clear quotation.
              </li>
              <li>
                <strong>Mobile-first structure.</strong> We map pages and
                navigation starting with the phone experience.
              </li>
              <li>
                <strong>Design.</strong> You review layouts for phone, tablet
                and desktop and give feedback.
              </li>
              <li>
                <strong>Development.</strong> We build the website in stages and
                keep you updated.
              </li>
              <li>
                <strong>Testing.</strong> We check speed, forms, links and
                different devices and browsers.
              </li>
              <li>
                <strong>Launch.</strong> We take the site live and show you how
                to manage it.
              </li>
              <li>
                <strong>Support.</strong> We stay available for updates, fixes
                and improvements.
              </li>
            </ol>

            <p>You approve each stage, so there are no surprises.</p>

            <h3 className={h3Class}>What We Need From You</h3>

            <ul className={ulClass}>
              <li>Business name, logo and brand colours</li>
              <li>Short description of your services or products</li>
              <li>Good photos, preferably clear and bright</li>
              <li>Contact details, WhatsApp number and address</li>
              <li>Examples of websites you like, viewed on your phone</li>
              <li>Content for key pages, or our help to prepare it</li>
            </ul>

            <p>
              If you are not ready, we can guide you on what to collect first.
            </p>

            <h3 className={h3Class}>Common Mobile Responsive Mistakes</h3>

            <ul className={ulClass}>
              <li>
                <strong>Shrinking the desktop site.</strong> A desktop layout
                squeezed onto a phone is hard to read and use.
              </li>
              <li>
                <strong>Tiny buttons.</strong> Fingers need more space than a
                mouse pointer.
              </li>
              <li>
                <strong>Heavy images.</strong> Large pictures slow pages and
                waste mobile data.
              </li>
              <li>
                <strong>Pop-ups that cover the screen.</strong> They frustrate
                visitors and are hard to close on a phone.
              </li>
              <li>
                <strong>Long forms.</strong> Typing on a phone is slow, so ask
                only what you need.
              </li>
              <li>
                <strong>Hidden contact buttons.</strong> Customers should find
                call and WhatsApp options immediately.
              </li>
              <li>
                <strong>Testing only on one device.</strong> Different phones
                and browsers can behave differently.
              </li>
              <li>
                <strong>Ignoring speed.</strong> A beautiful page that loads
                slowly loses visitors.
              </li>
            </ul>

            <h3 className={h3Class}>Making an Old Website Mobile Friendly</h3>

            <p>
              If you already have a website that looks poor on phones, we can
              help. We review the current site, decide whether it can be
              adjusted or needs a redesign, and recommend the most practical
              route. We also protect existing content and pages that already
              attract visitors, so you do not lose useful work.
            </p>

            <h3 className={h3Class}>What Affects the Cost</h3>

            <p>
              We quote after understanding your needs, because every project is
              different. The main factors are:
            </p>

            <ul className={ulClass}>
              <li>Number of pages and sections</li>
              <li>Custom design versus a simpler layout</li>
              <li>Features such as ecommerce, bookings or logins</li>
              <li>Amount of content and images</li>
              <li>Whether an existing site is being redesigned</li>
              <li>Maintenance and support after launch</li>
            </ul>

            <p>
              Share your requirements and budget, and we will suggest a
              practical plan.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix in Moradabad</h3>

            <ul className={ulClass}>
              <li>
                <strong>Local office.</strong> Meet us at 12/11, Buddhi Vihar
                Phase 2, Moradabad, Uttar Pradesh 244001.
              </li>
              <li>
                <strong>Experience.</strong> 250+ projects, 270+ clients and a
                4.7 out of 5 rating.
              </li>
              <li>
                <strong>One team.</strong> Web development, UI/UX, mobile apps,
                cloud and digital marketing together.
              </li>
              <li>
                <strong>Plain communication.</strong> Clear explanations and
                written scope.
              </li>
              <li>
                <strong>Support after launch.</strong> Help is available when
                you need changes.
              </li>
            </ul>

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
              . Tell us about your business and we will plan a website that
              works beautifully on every screen.
            </p>

            <h3 className={h3Class}>Frequently Asked Questions</h3>

            <div className="mt-6 space-y-6">
              {faqs.map((item, index) => (
                <div key={item.q}>
                  <h4 className="mb-3 font-semibold text-gray-900">
                    {index + 1}. {item.q}
                  </h4>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/mobile-responsive-website-development-moradabad"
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