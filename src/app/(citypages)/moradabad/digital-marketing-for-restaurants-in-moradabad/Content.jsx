import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";

const dinerMoments = [
  { label: "Hungry right now.", text: "They search on Google Maps for restaurants near me, check ratings, photos, opening hours and distance, then call or get directions." },
  { label: "Planning ahead.", text: "They look for places for a birthday, family meal, office party or festival, and care about menu, ambience, seating, parking and booking." },
  { label: "Craving something specific.", text: "They search for a dish, such as biryani, momos, pizza, chaat, sweets, cakes or a thali, and want to see who serves it well nearby." },
  { label: "Ordering at home.", text: "They look for delivery or pickup, check the menu and prefer a simple, trustworthy way to order." },
];

const serviceBlocks = [
  { title: "Google Business Profile and Local Search", text: "For most restaurants this is the most important starting point. We help you set up and maintain an accurate profile with the right name, category, address, phone number, opening hours, menu, photos, posts and a booking or order link. We also help you respond to reviews, so more nearby diners see an active, trustworthy business." },
  { title: "Restaurant Website and Online Menu", text: "A fast, mobile-friendly website with a clear menu, photos, location, timings, contact buttons and an easy ordering or reservation option makes decisions simple. A well-designed menu page also helps your restaurant appear in searches for specific dishes." },
  { title: "Online Ordering Support", text: "We can help you build ordering into your own website, so you are not dependent on outside platforms for every order. Outside delivery platforms can still be useful, and the right mix depends on your margins and customers." },
  { title: "Social Media Marketing", text: "Food is made for Instagram and Facebook. We plan content that shows your dishes, kitchen, team, ambience, festivals, offers and customer moments. Regular, honest posting keeps your restaurant fresh in the minds of people and gives them reasons to visit." },
  { title: "Reels and Short Video", text: "Short food videos can attract new people to your page. We plan ideas, scripts, captions and posting schedules. If you need professional shooting or editing, we will confirm the scope and who handles it at the start." },
  { title: "Paid Advertising", text: "Search and social ads can bring people in at the right moment, such as a new menu launch, weekend special, festival offer, event night or restaurant opening. Our shooting institute client told us that targeted ads helped their grand opening, and the same approach can work well for restaurant launches." },
  { title: "Reviews and Reputation", text: "Reviews shape the decision of many diners. We help you set up a polite process to ask happy guests for feedback and to reply calmly to complaints. Replies that are warm and solution-focused often impress future customers." },
  { title: "Offers, Events and Seasonal Campaigns", text: "We plan campaigns around local and seasonal moments, such as festivals, wedding season, exam results, long weekends, cricket matches, cold-weather dishes and summer drinks." },
  { title: "Tracking and Reporting", text: "We track calls, direction requests, bookings, orders, link clicks and website actions where possible, then show you what is working in simple monthly reports." },
];

const businessTypes = [
  { label: "Family restaurants and dine-in:", text: "highlight ambience, family seating, signature dishes, parking and booking options." },
  { label: "Cafes and bakeries:", text: "show fresh bakes, coffee, cakes and custom orders. Make it simple for people to place an order for birthdays and celebrations." },
  { label: "Sweet shops and snack counters:", text: "promote festival boxes, seasonal specials and bulk orders for weddings and gifting." },
  { label: "Cloud kitchens and delivery-first brands:", text: "focus on a strong menu page, clear ordering, delivery area information and offers that bring repeat orders." },
  { label: "Banquet halls and catering:", text: "show event photos, menu options, capacity and enquiry forms for bookings." },
  { label: "Resorts and hotel restaurants:", text: "support dining with seasonal packages, stay and dine offers and event nights. A resort client noted a noticeable boost in bookings during peak seasons after our digital campaigns." },
  { label: "Fast food and street food brands:", text: "use short, energetic videos, combo offers and clear location details." },
];

const standOut = [
  "Bright, real photos of your best dishes, not blurry or stock images",
  "A current menu with clear names and descriptions",
  "Accurate opening hours, including festival and holiday timings",
  "A map pin that places you correctly",
  "A phone number that someone answers",
  "Recent reviews and polite replies",
  "Easy options to call, order, book or get directions",
  "Information about parking, seating, family friendliness and delivery area",
  "Food licence details displayed where required",
];

const repeatCustomers = [
  "Invite happy guests to follow your page and leave a review",
  "Share weekly specials and new items through your social pages",
  "Offer simple loyalty ideas, such as a stamp card or a special for returning guests",
  "Collect phone numbers with permission and send occasional offers by WhatsApp",
  "Celebrate customer moments, with their consent, such as birthdays and anniversaries",
  "Ask for feedback and act on it",
];

const basics = [
  "Make sure the food and service match what your photos and posts promise",
  "Keep the menu online up to date and remove items that are unavailable",
  "Answer phone calls and messages quickly, especially at busy hours",
  "Train staff to politely invite feedback",
  "Handle complaints quickly and respectfully",
  "Keep delivery times and packaging reliable",
];

const process = [
  { label: "Discovery.", text: "We learn about your restaurant, cuisine, customers, location and goals." },
  { label: "Audit.", text: "We review your Google profile, website, social pages, reviews and any running ads or delivery listings." },
  { label: "Strategy.", text: "We decide priorities, such as improving local search, building the menu page, launching a campaign or growing social media." },
  { label: "Foundation.", text: "We fix or build the listings, website pages and tracking that your marketing depends on." },
  { label: "Launch.", text: "We start content and campaigns in stages, and respond to early signals." },
  { label: "Coordinate.", text: "We work with you or your manager for approvals, photos and offers." },
  { label: "Report and improve.", text: "You receive a clear monthly report, and we adjust based on real data." },
];

const costFactors = [
  "The number of outlets and delivery areas",
  "The condition of your current Google profile, website and social pages",
  "The amount of food photography, design and video you need",
  "Whether you run paid ads, since ad spend is separate from service fees",
  "The amount of competition in your area",
  "Reporting and coordination needs",
];

const whyUs = [
  { label: "Wide experience:", text: "our homepage shows a 4.7 out of 5 rating, 250+ projects and 270+ clients." },
  { label: "Food and hospitality experience:", text: "our work includes a bakery website for easy online ordering and campaigns for a resort during peak seasons." },
  { label: "Website and marketing together:", text: "we build the website and run the marketing, so there are fewer gaps between design, development and campaigns." },
  { label: "A Moradabad team:", text: "we understand local tastes, festivals and buying habits." },
  { label: "Clear reporting:", text: "we measure calls, orders and customer actions, not only likes." },
  { label: "Honest expectations:", text: "we do not guarantee orders, footfall or rankings. We promise careful work, clear tracking and steady improvement." },
];

const mistakes = [
  "Leaving the Google profile unverified or outdated",
  "Using poor or dark food photos",
  "Ignoring reviews, especially negative ones",
  "Posting only when you have an offer",
  "Running ads before the menu page or ordering link is ready",
  "Depending entirely on outside delivery platforms",
  "Making offers that hurt your margins",
  "Not tracking how customers found you",
];

const faqs = [
  { q: "What is digital marketing for restaurants?", a: "It uses Google, your website, social media, ads and reviews to help diners find you, trust you and order or book." },
  { q: "Where should a restaurant start?", a: "Start with a verified, complete Google Business Profile and good food photos. Then add social media and ads." },
  { q: "Are Instagram and Facebook useful for restaurants?", a: "Yes. Food looks great on social media, and regular posts keep your restaurant fresh in the minds of people." },
  { q: "Should I rely on delivery apps or my own ordering?", a: "Many restaurants use both. Your own ordering can reduce dependence on outside platforms. We help you choose the right mix." },
  { q: "Can you guarantee more customers?", a: "No. We cannot guarantee orders, footfall or rankings. We focus on visibility, trust and clear tracking." },
  { q: "Do you create food videos and Reels?", a: "We plan ideas, scripts and captions. We confirm shooting and editing arrangements at the start." },
  { q: "How much does restaurant digital marketing cost?", a: "Cost depends on outlets, content and ad spend. Share your goals for a clear proposal." },
  { q: "How soon will I see results?", a: "Ads can bring people in sooner. SEO and social growth build over months. We set realistic expectations after an audit." },
  { q: "Can you help with online reviews?", a: "Yes. We help set up a polite review process and write calm, helpful replies." },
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
              Digital Marketing for Restaurants in Moradabad
            </h2>

            <p>
              Nobody chooses a restaurant by accident anymore. A family planning
              a weekend dinner, a group of friends deciding where to celebrate,
              or a hungry office worker looking for lunch will usually pick up a
              phone first. They search for places nearby, look at photos, scan
              the menu, read recent reviews and check the distance before they
              decide. If your restaurant shows up with clear information and
              appetising photos, you win the table. If it does not, they go
              somewhere else.
            </p>

            <p>
              Zentrix Infotech provides digital marketing for restaurants in
              Moradabad. We help restaurants, cafes, bakeries, sweet shops, cloud
              kitchens and catering businesses get found on Google, build a lively
              social media presence, run offers that bring people in and make
              ordering and booking easy. Our office is at 12/11, Buddhi Vihar
              Phase 2, Moradabad, so we can meet you in person to plan your
              campaigns.
            </p>

            <h3 className={h3Class}>How Diners Decide Where to Eat</h3>

            <p>
              Understanding the way people choose a place to eat helps you spend
              your marketing time wisely.
            </p>

            <LabelList items={dinerMoments} />

            <p>
              Each of these moments is a chance for your business to appear.
              Digital marketing is about being present at all of them.
            </p>

            <h3 className={h3Class}>Our Digital Marketing Services for Restaurants</h3>

            <p>
              Zentrix Infotech combines web development, UI/UX design, SEO, social
              media, paid ads and content, so your restaurant marketing sits on a
              strong digital base. Our portfolio includes work for a bakery whose
              owner described the website as inviting and easy for customers to
              order online, and our client list includes a resort that saw a boost
              in bookings during peak seasons after our campaigns.
            </p>

            <TitledBlocks items={serviceBlocks} />

            <h3 className={h3Class}>Marketing Ideas for Different Food Businesses</h3>

            <LabelList items={businessTypes} />

            <h3 className={h3Class}>
              What Makes a Restaurant Page or Listing Stand Out
            </h3>

            <PlainList items={standOut} />

            <p>
              Please check the current food business rules for any licence display
              requirements before publishing.
            </p>

            <h3 className={h3Class}>Building Repeat Customers</h3>

            <p>
              New diners matter, but regulars keep a restaurant alive. Digital
              marketing can help bring people back.
            </p>

            <PlainList items={repeatCustomers} />

            <p>
              A small group of loyal customers often brings in friends and
              family, which is some of the best marketing a restaurant can have.
            </p>

            <h3 className={h3Class}>
              Getting the Basics Right Inside the Restaurant
            </h3>

            <p>
              Marketing can bring people to your door, but the experience decides
              if they return. Good digital marketing works best when it is matched
              by good operations.
            </p>

            <PlainList items={basics} />

            <h3 className={h3Class}>Our Restaurant Marketing Process</h3>

            <ol className={olClass}>
              {process.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ol>

            <h3 className={h3Class}>What Affects the Cost of Restaurant Marketing</h3>

            <p>
              We recommend a plan after understanding your goals. The main
              factors are:
            </p>

            <PlainList items={costFactors} />

            <p>
              Starting with the essentials and then growing, such as a strong
              Google profile and a few well-planned posts each week, is often more
              effective than doing everything at once.
            </p>

            <h3 className={h3Class}>Why Choose Zentrix Infotech</h3>

            <LabelList items={whyUs} />

            <h3 className={h3Class}>Common Restaurant Marketing Mistakes to Avoid</h3>

            <PlainList items={mistakes} />

            <h3 className={h3Class}>Start Your Restaurant Marketing in Moradabad</h3>

            <p>
              Tell us about your restaurant, your customers and what you want more
              of, whether that is dine-in tables, delivery orders, event bookings
              or steady regulars. We will suggest a practical first step.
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
                  to discuss your restaurant.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/digital-marketing-for-restaurants-in-moradabad"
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