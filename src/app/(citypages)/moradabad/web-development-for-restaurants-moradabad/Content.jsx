import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const mustDo = [
  { label: "Shows the food.", text: "Appetising photos and a clear menu make people want to visit." },
  { label: "Answers practical questions.", text: "Location, timings, parking, cuisine and contact details should be easy to find." },
  { label: "Makes action simple.", text: "Calling, booking a table, ordering or getting directions should take a tap or two." },
  { label: "Builds trust.", text: "Real photos, customer feedback and a clean look show that you care about quality." },
  { label: "Works on a phone.", text: "Most food searches happen on mobile, often when people are already out." },
  { label: "Stays current.", text: "Timings, specials and prices should match what customers find at the restaurant." },
];

const siteTypes = [
  { label: "Family and fine dining restaurants.", text: "Menu, ambience photos, table reservation and event enquiry options." },
  { label: "Cafes and bakeries.", text: "Product galleries, cake and pastry catalogues and custom order enquiries." },
  { label: "Sweet shops and snack brands.", text: "Festival menus, gift boxes and bulk order options." },
  { label: "Cloud kitchens.", text: "Online menus and ordering pages built around delivery." },
  { label: "Banquet halls and catering services.", text: "Venue photos, menus, packages and enquiry forms for weddings and events." },
  { label: "Resort and hotel restaurants.", text: "Dining pages that link with room, event and booking information." },
  { label: "Fast food and takeaway outlets.", text: "Quick menus with call and order options." },
  { label: "Food and spice brands.", text: "Online stores for packaged food products." },
];

const features = [
  { label: "Online menu.", text: "A clear, easy-to-read menu with categories, descriptions and photos, designed to load fast on phones." },
  { label: "Photo gallery.", text: "Pictures of dishes, interiors and events supplied by you." },
  { label: "Table reservation or enquiry.", text: "A short form or call and WhatsApp option for booking." },
  { label: "Online ordering support.", text: "Order forms or an ordering system for pickup and delivery, depending on how you work." },
  { label: "Party and catering enquiry form.", text: "A form for birthdays, weddings, corporate events and bulk orders." },
  { label: "Location map and timings.", text: "Address, directions, opening hours and parking information." },
  { label: "Call and WhatsApp buttons.", text: "One-tap contact for mobile visitors." },
  { label: "Offers and specials.", text: "A section for daily specials, festival offers and new dishes." },
  { label: "Gift and festival menus.", text: "Seasonal pages for occasions such as Diwali, Eid, Christmas and weddings." },
  { label: "Customer reviews.", text: "Real feedback shown to build trust." },
  { label: "Easy admin panel.", text: "A simple dashboard so your team can update menus, prices and offers without a developer." },
];

const ownOrdering = [
  "Build direct relationships with customers.",
  "Keep more of each order, since third-party commissions are avoided.",
  "Promote your own offers and festival menus.",
  "Collect contact details, with consent, for repeat orders.",
];

const design = [
  { label: "Strong photography.", text: "Large, good-quality images of your dishes. We can guide you on how to take better photos with a phone." },
  { label: "Clear menu layout.", text: "Categories, prices and veg or non-veg labels that are easy to scan." },
  { label: "Brand feeling.", text: "Colours, fonts and style that match your restaurant, whether it is a cosy cafe or a banquet hall." },
  { label: "Simple navigation.", text: "A visitor should reach the menu, location or booking in a tap." },
  { label: "Mobile-first layout.", text: "Large buttons and readable text for small screens." },
];

const seo = [
  "Clear titles, descriptions and headings",
  "Accurate name, address and phone details",
  "Separate pages for menu, events and catering",
  "Image names and descriptions",
  "Fast loading pages",
  "Links that work well with your Google Business Profile",
];

const process = [
  { label: "Discovery.", text: "We learn about your restaurant, customers, menu, location and goals." },
  { label: "Plan and quote.", text: "We list pages, features and timeline, and share a clear quotation." },
  { label: "Content planning.", text: "We organise your menu, photos and key messages." },
  { label: "Design.", text: "You review layouts for desktop and mobile and share feedback." },
  { label: "Development.", text: "We build the site in stages so you can see progress." },
  { label: "Testing.", text: "We check the menu, forms, ordering, links, speed and different devices." },
  { label: "Launch.", text: "We take the website live and train your team to update it." },
  { label: "Support and growth.", text: "We stay available for updates, seasonal pages and marketing support." },
];

const needs = [
  "Restaurant name, logo and brand colours",
  "Full menu with descriptions and prices",
  "Good photos of dishes, interiors and your team",
  "Address, timings, phone and WhatsApp numbers",
  "Details of events, catering and party packages",
  "Delivery areas and ordering process, if you offer them",
  "Food licence or other details you wish to display",
  "Customer reviews or testimonials, if available",
];

const mistakes = [
  { label: "Menu as a hard-to-read file.", text: "Large documents that load slowly frustrate mobile users. A web menu is better." },
  { label: "Poor photos.", text: "Dark or blurry pictures make food look unappealing." },
  { label: "Missing timings or address.", text: "Basic details must be easy to find." },
  { label: "Outdated prices.", text: "Customers dislike surprises at the counter." },
  { label: "No mobile focus.", text: "Most diners will visit on a phone." },
  { label: "Hidden contact options.", text: "Call and WhatsApp buttons should always be near." },
  { label: "Slow replies to enquiries.", text: "A catering or party enquiry needs a quick response." },
  { label: "Never updating.", text: "Seasonal menus and offers keep the site fresh." },
];

const costFactors = [
  "Size of the menu and number of pages",
  "Custom design versus a simpler layout",
  "Ordering, booking or payment features",
  "Photography and content support",
  "Integrations with forms, WhatsApp or other tools",
  "Ongoing maintenance and updates",
];

const whyUs = [
  { label: "Local office.", text: "Visit us at 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001." },
  { label: "Experience.", text: "250+ projects, 270+ clients and a 4.7 out of 5 rating." },
  { label: "One team.", text: "Web development, UI/UX and digital marketing together." },
  { label: "Clear communication.", text: "Plain language, written scope and regular updates." },
  { label: "Support after launch.", text: "Help is available when your menu, prices or offers change." },
];

const faqs = [
  { q: "Does my restaurant need a website?", a: "Yes. Diners check menus, photos and timings online before they decide where to eat." },
  { q: "What should a restaurant website include?", a: "Include a menu, photos, address, timings, contact buttons and a booking or ordering option." },
  { q: "Can customers order food from the website?", a: "Yes. We can add online ordering or order enquiry options that suit how you work." },
  { q: "Can you build a website for a cafe, bakery or cloud kitchen?", a: "Yes. We build sites for restaurants, cafes, bakeries, sweet shops, cloud kitchens and caterers." },
  { q: "Can I update the menu and prices myself?", a: "Yes. We provide an easy admin panel and train your team." },
  { q: "Will the website work on mobile phones?", a: "Yes. We design and test every site for phones, tablets and desktops." },
  { q: "Can you add table booking and party enquiry forms?", a: "Yes. We add reservation options and enquiry forms for parties and catering." },
  { q: "Will people find my restaurant on Google?", a: "We build SEO foundations. Ongoing SEO and marketing help you reach more local diners." },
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
              Web Development for Restaurants in Moradabad
            </h2>

            <p>
              Before choosing where to eat, most people now look at their
              phones. They search for a restaurant near them, check the menu,
              look at photos, read reviews and decide where to go or what to
              order. If your restaurant has no website, or a poor one, those
              hungry customers choose someone else.
            </p>

            <p>
              Zentrix Infotech is a web development company in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. Our web development service for
              restaurants builds websites that show your food, answer common
              questions and make it easy for customers to visit, order or book.
            </p>

            <h3 className={h3Class}>What a Restaurant Website Must Do</h3>

            <p>
              A restaurant website has a simple job. It should help a hungry or
              planning customer decide quickly. A good one:
            </p>

            <LabelList items={mustDo} />

            <h3 className={h3Class}>Types of Food Business Websites We Build</h3>

            <LabelList items={siteTypes} />

            <h3 className={h3Class}>Features We Can Build</h3>

            <LabelList items={features} />

            <p>
              You do not need all of these. We help you choose features that
              suit your kind of business and budget.
            </p>

            <h3 className={h3Class}>Own Ordering or Delivery Apps?</h3>

            <p>
              Many restaurants use delivery apps. They bring orders but also
              take commissions and keep customer details. A website with its own
              ordering option helps you:
            </p>

            <PlainList items={ownOrdering} />

            <p>
              Own ordering takes effort to promote, and some customers prefer
              delivery apps. Many restaurants use both. We help you decide what
              fits your kitchen, delivery capacity and budget.
            </p>

            <h3 className={h3Class}>Design That Makes People Hungry</h3>

            <p>Food is visual. Our designs focus on:</p>

            <LabelList items={design} />

            <p>
              Our portfolio includes Morning Bites, a bakery whose owner told us
              the website is inviting and makes it simple for customers to order
              online. Southern Palate, a spice business, shared that its online
              store is easy for customers to browse and order from. Kairvi Fort
              Resort said the website we built is elegant and functional. This
              experience helps us design food and hospitality websites that feel
              welcoming and work smoothly.
            </p>

            <h3 className={h3Class}>Menus That Are Easy to Update</h3>

            <p>
              Menus change often. Prices rise, dishes are added, and festival
              specials come and go. An outdated menu frustrates customers. We
              build your website so that your team can update menu items,
              prices, photos and offers through a simple admin panel. If you
              prefer, we can also handle updates for you.
            </p>

            <p>
              Remember to keep prices and availability honest. Customers trust a
              restaurant more when the website matches what they find at the
              table.
            </p>

            <h3 className={h3Class}>Speed and Mobile Experience</h3>

            <p>
              Restaurant websites carry many images, which can slow pages down.
              We size photos properly, keep layouts clean and test on mobile
              networks so that your menu opens quickly, even on a slower
              connection. A fast site keeps hungry visitors on the page.
            </p>

            <h3 className={h3Class}>Be Easy to Find on Google</h3>

            <p>
              Many diners find restaurants through Google searches and map
              results. We prepare your website with:
            </p>

            <PlainList items={seo} />

            <p>
              We can also guide you on keeping your Google listing complete,
              with photos, timings and replies to reviews. Search results depend
              on many factors, so we do not promise specific rankings, but we
              build a strong foundation. Ongoing SEO and digital marketing can
              help you reach more local diners.
            </p>

            <h3 className={h3Class}>Legal and Information Basics</h3>

            <p>
              Food businesses have rules to follow. Your website should display
              accurate business details, and where required, food licence
              information. Rules can change, so we recommend that you confirm
              current requirements and share the correct details with us. Keep
              allergen and ingredient information accurate if you display it,
              and avoid claims about health benefits that you cannot support.
            </p>

            <h3 className={h3Class}>Our Web Development Process</h3>

            <LabelList items={process} ordered />

            <p>Each stage ends with your approval, so you stay in control.</p>

            <h3 className={h3Class}>What We Need From You</h3>

            <PlainList items={needs} />

            <p>
              If you do not have good photos yet, we can guide you on how to
              capture them.
            </p>

            <h3 className={h3Class}>Common Restaurant Website Mistakes</h3>

            <LabelList items={mistakes} />

            <h3 className={h3Class}>What Affects the Cost</h3>

            <p>
              We quote after understanding your restaurant, because every
              business is different. The main factors are:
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
              . Tell us about your restaurant and we will plan the right
              website.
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
              currentSlug="/moradabad/web-development-for-restaurants-moradabad"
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