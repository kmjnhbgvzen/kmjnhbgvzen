import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              IT Services for Small Business in Moradabad: A Practical
              Owner&rsquo;s Guide
            </h2>

            <p>
              If you run a small business in Moradabad, you probably wear every
              hat. You are the salesperson, accountant, manager and, when the
              Wi-Fi stops working, the IT department. You do not have time to
              learn technical jargon, and you cannot afford to waste money on
              tools your business does not need.
            </p>

            <p>
              Yet customers now expect even a small shop, clinic, workshop or
              coaching centre to be easy to find online. They search on Google,
              check your photos and reviews, and message you on WhatsApp before
              they visit. A small business that is invisible online often loses
              customers to a competitor that is easier to find.
            </p>

            <p>
              Zentrix Infotech provides IT services for small businesses in
              Moradabad. Our team at Buddhi Vihar Phase 2 has delivered 250+
              projects for 270+ clients and holds a 4.7/5 rating. This guide
              explains, in plain language, what a small business really needs,
              what can wait and how to avoid expensive mistakes.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Small Businesses Need IT Services
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Customers look online first.</strong> Before they call,
                many people check your website, Google listing and reviews. If
                they find nothing, they may assume you are closed or less
                trustworthy.
              </li>
              <li>
                <strong>Manual work eats the owner&rsquo;s time.</strong>{" "}
                Writing bills by hand, tracking stock in notebooks and
                answering the same questions repeatedly takes time you could
                spend on customers.
              </li>
              <li>
                <strong>Big competitors are online.</strong> Even if your
                competitors are small, those who show up on Google and respond
                fast on WhatsApp get the first call.
              </li>
              <li>
                <strong>Mistakes cost more when budgets are tight.</strong> A
                wrong purchase hurts a small business far more than a large
                one. Good guidance protects your cash.
              </li>
              <li>
                <strong>You rarely have an IT person.</strong> Outsourced IT
                gives you expert help without a full-time salary.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              The Seven IT Essentials for a Small Business
            </h3>

            <p>
              You do not need everything. Start with these seven and add only
              what your business truly needs.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              1. A simple, professional website
            </h4>

            <p>
              Your website is your 24-hour shopfront. It should clearly show
              what you do, where you are, how to contact you and why customers
              should choose you. It must load quickly and look good on a phone,
              because most visitors will use one.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              2. A complete Google Business Profile
            </h4>

            <p>
              For local customers, this is often more important than the
              website itself. Add your correct address, phone number, timings,
              photos and services, and ask happy customers for honest reviews.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              3. A clear way to enquire
            </h4>

            <p>
              Make it very easy to contact you. A call button, a WhatsApp link
              and a short enquiry form remove friction. Every extra step loses
              some customers.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              4. Basic design and branding
            </h4>

            <p>
              A clean logo, consistent colours and readable text make a small
              business look established. Good design is not decoration. It
              builds trust in the first few seconds.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              5. Reliable hosting and backups
            </h4>

            <p>
              If your website goes down or your data is lost, you lose
              enquiries and credibility. Make sure your site is hosted reliably
              and that backups are taken and tested.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              6. One tool to remove your biggest manual task
            </h4>

            <p>
              Look at what wastes the most time each week, whether it is
              billing, stock, appointments or follow-ups. Choose one tool or
              simple custom system for it, instead of trying to digitise
              everything at once.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              7. A small, steady marketing effort
            </h4>

            <p>
              Marketing does not need a huge budget. Consistent local SEO, a
              few well-targeted ads and regular posts usually work better than
              a big burst followed by silence.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How IT Services Help Different Small Businesses in Moradabad
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Retail shops and showrooms.</strong> A website or
                catalogue with products, a Google profile and WhatsApp ordering
                help customers choose you before they walk in. A pharmacy
                client told us that its online presence was almost zero before,
                and that people now find it through search and social ads, with
                orders and footfall growing steadily.
              </li>
              <li>
                <strong>Clinics and small hospitals.</strong> Patients look for
                a nearby doctor, check reviews and prefer easy appointment
                booking. One hospital client described its website as clean,
                professional and easy for booking, and said patient enquiries
                through Google and social media rose consistently.
              </li>
              <li>
                <strong>Exporters and handicraft businesses.</strong> Buyers
                abroad and in other cities judge you by your online catalogue.
                A professional site with clear product pages and an enquiry
                form can open doors that trade fairs and phone calls alone
                cannot. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className="text-blue-600 hover:underline"
                >
                  blog guide on export website development
                </Link>{" "}
                explains how foreign buyers think.
              </li>
              <li>
                <strong>Coaching centres, schools and training institutes.</strong>{" "}
                Course details, fee information, admission enquiry forms and a
                simple student portal save front-desk time. One shooting
                institute client told us that targeted ads for its grand
                opening brought student enquiries through Instagram and Google.
              </li>
              <li>
                <strong>Restaurants, bakeries and food businesses.</strong> A
                menu, photos, location and online ordering make it easy for
                customers to choose you. A bakery client said its website is
                inviting and makes it simple for customers to order online.
              </li>
              <li>
                <strong>Builders, dealers and service businesses.</strong>{" "}
                Lead-focused pages and local campaigns help you reach customers
                you could not reach earlier. A bath and tiles dealer told us
                its local visibility improved and enquiries came steadily
                through social media and search.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What You Can Do Yourself and What to Hand Over
            </h3>

            <p>
              You do not have to outsource everything. A sensible split looks
              like this.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              Do it yourself
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>Reply to reviews and messages</li>
              <li>Take clear photos of your work, products or premises</li>
              <li>Keep your Google profile timings and offers current</li>
              <li>Collect customer feedback and testimonials</li>
              <li>Decide your goals and priorities</li>
            </ul>

            <h4 className="text-lg font-semibold text-gray-900">
              Hand it to a professional
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>Website design and development</li>
              <li>Technical setup, hosting, backups and security</li>
              <li>Custom software or app development</li>
              <li>SEO and advertising set-up and tracking</li>
              <li>Fixing errors and ongoing maintenance</li>
            </ul>

            <p>
              This keeps your costs sensible, because you spend your own time
              where it is most useful and rely on experts where mistakes are
              costly.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Common IT Mistakes Small Businesses Make
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Buying a cheap website with no plan.</strong> A site
                with no structure or enquiry path may look fine but bring no
                customers.
              </li>
              <li>
                <strong>Skipping the mobile test.</strong> If it is awkward on
                a phone, many visitors will leave.
              </li>
              <li>
                <strong>Not owning your accounts.</strong> Domain, hosting and
                social accounts should be in your name, not only the
                freelancer&rsquo;s.
              </li>
              <li>
                <strong>Doing too much at once.</strong> An app, software, a
                store and ads at the same time often exhaust the budget before
                anything works.
              </li>
              <li>
                <strong>Never updating.</strong> An unmaintained website
                becomes slow, insecure and out of date.
              </li>
              <li>
                <strong>Ignoring reviews.</strong> Unanswered reviews, good or
                bad, make a business look careless.
              </li>
              <li>
                <strong>Trusting guaranteed rankings.</strong> Nobody can
                promise page-one results. Ethical providers explain what they
                can influence.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              A Simple 90-Day Plan for a Small Business
            </h3>

            <p>This is an example you can adapt.</p>

            <h4 className="text-lg font-semibold text-gray-900">
              Days 1-30: Be findable
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>Plan and build, or improve, your website</li>
              <li>Complete your Google Business Profile</li>
              <li>Add call, WhatsApp and enquiry buttons</li>
            </ul>

            <h4 className="text-lg font-semibold text-gray-900">
              Days 31-60: Be visible
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>Publish helpful pages or posts about your main services</li>
              <li>Ask satisfied customers for reviews</li>
              <li>Start light local SEO and a small test campaign</li>
            </ul>

            <h4 className="text-lg font-semibold text-gray-900">
              Days 61-90: Be efficient
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>Pick the biggest manual task and fix it with a tool</li>
              <li>Review which channels brought enquiries</li>
              <li>Decide what to improve next</li>
            </ul>

            <p>
              Small, steady steps let you see what works before spending more.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Affects the Cost of IT Services
            </h3>

            <p>
              We do not list fixed prices because projects differ, but these
              factors usually decide the cost:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              <li>Number of pages and features</li>
              <li>Custom design versus a simpler layout</li>
              <li>Online ordering, payments or booking</li>
              <li>Integration with tools you already use</li>
              <li>Whether you provide content or need help creating it</li>
              <li>Ongoing hosting, maintenance and marketing</li>
            </ul>

            <p>
              A good provider helps you start with what matters most and add
              features later, so you are never forced to buy more than you
              need.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Small Businesses Choose Zentrix Infotech
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Local and approachable.</strong> Our office is at
                12/11, Buddhi Vihar Phase 2, Moradabad. You can call, message
                or visit.
              </li>
              <li>
                <strong>One team.</strong> Design, development, cloud and
                marketing are handled together, so you avoid juggling vendors.
              </li>
              <li>
                <strong>A visible portfolio.</strong> Our work includes The
                Buyzaar Mart, PS Decor, Vasterior, Alluring Glimpses, KDEDU and
                HerbsFox.
              </li>
              <li>
                <strong>Plain-language advice.</strong> We tell you what you
                need now and what you can safely skip.
              </li>
              <li>
                <strong>Room to grow.</strong> We build so you can add features
                later without starting from scratch.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Questions to Ask Before You Hire
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>Can you show live projects for businesses like mine?</li>
              <li>What exactly is included in the quote, and what costs extra?</li>
              <li>Will I own my domain, website and accounts?</li>
              <li>Who helps me after launch?</li>
              <li>Can I start small and expand later?</li>
            </ul>

            <p>Any trustworthy provider will answer these openly.</p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Talk to Us About Your Business
            </h3>

            <p>
              Tell us what your business does and what is not working, and we
              will suggest a sensible first step. Call{" "}
              <a
                href="tel:+917248800839"
                className="text-blue-600 hover:underline"
              >
                +91 72488 00839
              </a>
              , WhatsApp{" "}
              <a
                href="https://wa.me/916397036898"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                +91 63970 36898
              </a>{" "}
              or email{" "}
              <a
                href="mailto:info@zentrixinfotech.com"
                className="text-blue-600 hover:underline"
              >
                info@zentrixinfotech.com
              </a>{" "}
              to book a consultation.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Frequently Asked Questions
            </h3>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  1. What IT services does a small business need first?
                </h4>
                <p>
                  Start with a mobile-friendly website, a Google Business
                  Profile and easy contact options.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  2. Does Zentrix Infotech work with small businesses?
                </h4>
                <p>
                  Yes. We work with startups, small businesses and larger
                  organisations.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  3. Where is your Moradabad office?
                </h4>
                <p>12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001.</p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  4. Can I start small and add features later?
                </h4>
                <p>Yes. We plan your project so it can grow in stages.</p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  5. Do I need a mobile app?
                </h4>
                <p>
                  Only if customers return often or book regularly. A good
                  website may be enough.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  6. Can you help me sell online?
                </h4>
                <p>Yes. We build online stores and ordering systems.</p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  7. Do you offer marketing for small businesses?
                </h4>
                <p>
                  Yes. We offer SEO, local SEO and advertising to bring in
                  calls and enquiries.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  8. Will I own my website?
                </h4>
                <p>We agree ownership terms in writing before work begins.</p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  9. Do you provide support after launch?
                </h4>
                <p>
                  Yes. We offer maintenance and support after your project goes
                  live.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  10. How do I get started?
                </h4>
                <p>Call +91 72488 00839 or email info@zentrixinfotech.com.</p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/it-services-for-small-business-moradabad"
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