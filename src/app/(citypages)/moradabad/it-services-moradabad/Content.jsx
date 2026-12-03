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
              IT Services in Moradabad: What Your Business Needs at Each Stage
              of Growth
            </h2>

            <p>
              A new shop, a ten-year-old factory and a multi-doctor hospital
              all need technology, but not the same technology and not at the
              same time. A startup that buys custom software before it has a
              website is spending in the wrong order. An established exporter
              still using paper registers is losing hours every week to work a
              system could do.
            </p>

            <p>
              That is why a list of IT services is only half the answer. The
              real question for any Moradabad business is: which IT service do
              I need now, which can wait and what comes next?
            </p>

            <p>
              Zentrix Infotech helps businesses answer that. Our team at Buddhi
              Vihar Phase 2, Moradabad, provides web development, UI/UX design,
              mobile apps, custom software, cloud solutions and digital
              marketing. We have delivered 250+ projects for 270+ clients and
              hold a 4.7/5 rating. This guide shows how to match IT services to
              your stage, so every rupee of your budget goes where it helps
              most.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              The Six IT Services at a Glance
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-200 px-3 py-2 font-semibold text-gray-900">
                      Service
                    </th>
                    <th className="border border-gray-200 px-3 py-2 font-semibold text-gray-900">
                      What it does for your business
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      Web development
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Gives customers a place to find, trust and contact you
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      UI/UX designing
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Makes your site or app easy and pleasant to use
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      Mobile app development
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Puts your service on customers&rsquo; phones
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      Custom software development
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Replaces manual work with systems built for your process
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      Cloud solutions
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Keeps your systems available, backed up and secure
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      Digital marketing
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Brings the right customers to what you built
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Each service solves a different problem. The order in which you
              use them matters as much as the services themselves.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Stage 1: Just Starting Out
            </h3>

            <p>
              <strong>Typical situation:</strong> a new business, a new clinic,
              a new shop or a person turning a skill into a service. Budget is
              limited, and you need customers more than systems.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              What to prioritise
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>A simple, professional website.</strong> It should
                state clearly what you offer, show your address and contact
                details, work on phones and have an easy enquiry or call
                button.
              </li>
              <li>
                <strong>Clean design.</strong> First impressions form in
                seconds, so clear layout and readable text matter more than
                fancy effects.
              </li>
              <li>
                <strong>Basic local visibility.</strong> A well-filled Google
                Business Profile and a few honest reviews help nearby customers
                find you.
              </li>
            </ul>

            <p>
              <strong>What can wait:</strong> custom software, a mobile app and
              large advertising budgets.
            </p>

            <p>
              <strong>Why:</strong> at this stage, you need proof that
              customers want what you offer. A lean website and local
              visibility give you that without a large investment.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Stage 2: Growing and Getting Busy
            </h3>

            <p>
              <strong>Typical situation:</strong> enquiries are coming in,
              staff is increasing and the owner is stretched across too many
              tasks. Spreadsheets and phone calls start to fail.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              What to prioritise
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>A stronger website.</strong> Add service or product
                pages, an online enquiry or booking system and content that
                answers customer questions.
              </li>
              <li>
                <strong>Digital marketing.</strong> Local SEO, Google and
                social media advertising and consistent content bring a steady
                flow of enquiries, instead of relying on word of mouth alone.
              </li>
              <li>
                <strong>Simple process tools.</strong> Start with the biggest
                time-waster, such as billing, order tracking or appointment
                management.
              </li>
              <li>
                <strong>Reliable hosting and backups.</strong> Your website now
                earns money, so downtime costs more.
              </li>
            </ul>

            <p>
              <strong>What can wait:</strong> a full custom ERP or a complex
              app.
            </p>

            <p>
              <strong>Why:</strong> growth stress usually comes from a few
              repeated tasks. Fixing those first gives the largest relief.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Stage 3: Established and Scaling
            </h3>

            <p>
              <strong>Typical situation:</strong> you have steady customers,
              multiple staff, maybe more than one location or channel, and you
              want efficiency and a stronger brand.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              What to prioritise
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Custom software.</strong> Billing, inventory, CRM,
                management portals and dashboards built around how you work can
                remove manual entry and reduce errors.
              </li>
              <li>
                <strong>E-commerce or portal features.</strong> Online
                ordering, dealer or franchise portals and customer accounts
                expand your reach.
              </li>
              <li>
                <strong>Mobile app (if it fits).</strong> If customers return
                often, book regularly or your team works in the field, an app
                can add value.
              </li>
              <li>
                <strong>Cloud infrastructure.</strong> Scalable hosting,
                security and backups protect what you have built.
              </li>
              <li>
                <strong>Ongoing marketing and optimization.</strong> Continuous
                SEO, campaigns and conversion improvements raise results over
                time.
              </li>
            </ul>

            <p>
              <strong>What to watch:</strong> avoid building everything at
              once. A phased plan with a first release lets you learn before
              investing more.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Stage 4: Large or Multi-Branch Organisations
            </h3>

            <p>
              <strong>Typical situation:</strong> hospitals, institutions,
              retail chains and manufacturers with many users, departments and
              data.
            </p>

            <h4 className="text-lg font-semibold text-gray-900">
              What to prioritise
            </h4>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Integrated systems.</strong> Connect websites, internal
                software and customer tools, so data is not re-entered in
                several places.
              </li>
              <li>
                <strong>Security and access control.</strong> Clear
                permissions, regular reviews and tested backups.
              </li>
              <li>
                <strong>Department-level digital presence.</strong> Separate
                pages, profiles or portals for different services, doctors,
                courses or product lines.
              </li>
              <li>
                <strong>Structured maintenance and support.</strong> Scheduled
                checks and a clear point of contact.
              </li>
              <li>
                <strong>Data and reporting.</strong> Dashboards that show
                leaders what is happening across the organisation.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Which IT Service Solves Which Problem?
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-200 px-3 py-2 font-semibold text-gray-900">
                      Your problem
                    </th>
                    <th className="border border-gray-200 px-3 py-2 font-semibold text-gray-900">
                      Likely service
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      &ldquo;Nobody can find us online&rdquo;
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      SEO, local SEO, website improvements
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      &ldquo;Our website exists but gets no enquiries&rdquo;
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      UI/UX redesign, content, marketing
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      &ldquo;We spend hours on billing and stock&rdquo;
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Custom software
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      &ldquo;Customers want to order or book from their
                      phone&rdquo;
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Web application or mobile app
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      &ldquo;Our site keeps going down&rdquo;
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      Cloud hosting and maintenance
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-3 py-2">
                      &ldquo;We do not know where to start&rdquo;
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      A consultation and roadmap
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              If your problem sits between two rows, a short conversation
              usually clarifies it.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              A Sample 12-Month Roadmap
            </h3>

            <p>
              This is an illustration, not a fixed plan. Your own roadmap
              depends on your business.
            </p>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Months 1-2: Foundation.</strong> Build or improve the
                website, set up your Google Business Profile and install basic
                tracking, so you know where enquiries come from.
              </li>
              <li>
                <strong>Months 3-4: Visibility.</strong> Begin local SEO,
                publish useful content and start small, focused advertising
                tests.
              </li>
              <li>
                <strong>Months 5-6: Process.</strong> Pick the biggest manual
                task and build or adopt a tool for it.
              </li>
              <li>
                <strong>Months 7-9: Expansion.</strong> Add features such as
                online booking, ordering or a customer area, based on what your
                data shows.
              </li>
              <li>
                <strong>Months 10-12: Strengthening.</strong> Review security,
                backups and speed. Plan the next year&rsquo;s priorities.
              </li>
            </ul>

            <p>
              Spreading work this way keeps costs manageable and lets each step
              prove its value before the next.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              IT Services for Different Industries in Moradabad
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Exporters and manufacturers.</strong> A catalogue
                website with detailed product pages, enquiry forms and search
                optimization helps buyers elsewhere find and trust you.
                Back-office software can handle orders and stock. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className="text-blue-600 hover:underline"
                >
                  blog guide on export website development
                </Link>{" "}
                explains how foreign buyers judge a website.
              </li>
              <li>
                <strong>Hospitals and clinics.</strong> Appointment-friendly
                sites, local SEO and reputation management help patients choose
                you. A hospital client told us its website made booking easy
                and that patient enquiries through Google and social media rose
                consistently.
              </li>
              <li>
                <strong>Schools and colleges.</strong> Admissions pages, fee
                information and student or staff portals reduce front-office
                work. Our education clients use their websites to give students
                and faculty simple access to resources.
              </li>
              <li>
                <strong>Retail and e-commerce.</strong> Online stores,
                delivery tools and targeted campaigns extend your reach. A
                pharmacy client said its online presence was almost zero
                before, and that orders and footfall have grown steadily since
                campaigns began.
              </li>
              <li>
                <strong>Real estate, hospitality and services.</strong>{" "}
                Lead-focused websites and campaigns matter most. A resort
                client reported a noticeable boost in bookings in peak seasons
                after its site and digital campaigns went live.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Affects the Cost of IT Services
            </h3>

            <p>
              We do not publish fixed prices because every project differs, but
              these factors usually decide the cost:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Scope:</strong> number of pages, features and user
                roles
              </li>
              <li>
                <strong>Design depth:</strong> standard layouts versus custom
                design work
              </li>
              <li>
                <strong>Integrations:</strong> payment gateways, third-party
                tools, existing software
              </li>
              <li>
                <strong>Content:</strong> whether you provide it or need help
                creating it
              </li>
              <li>
                <strong>Timeline:</strong> urgent work takes more resources
              </li>
              <li>
                <strong>Ongoing needs:</strong> hosting, maintenance and
                marketing
              </li>
            </ul>

            <p>
              A good provider explains these factors and offers options, so you
              can start with what matters most and add later.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How We Work With You
            </h3>

            <ol className="ml-4 list-decimal space-y-2">
              <li>
                <strong>Conversation.</strong> We learn your goals, customers
                and current problems.
              </li>
              <li>
                <strong>Recommendation.</strong> We tell you what to do first,
                what can wait and what you do not need.
              </li>
              <li>
                <strong>Written scope.</strong> You receive deliverables and
                timeline in writing.
              </li>
              <li>
                <strong>Design and development.</strong> We build in stages, so
                you can review as we go.
              </li>
              <li>
                <strong>Testing and launch.</strong> We check speed, mobile
                display, forms and security.
              </li>
              <li>
                <strong>Handover and training.</strong> Your team learns how to
                manage the system.
              </li>
              <li>
                <strong>Support and growth.</strong> We remain available for
                maintenance and marketing.
              </li>
            </ol>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Choose Zentrix Infotech for IT Services in Moradabad
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>One team for the whole journey,</strong> from design
                and development to cloud and marketing.
              </li>
              <li>
                <strong>A local office,</strong> at 12/11, Buddhi Vihar Phase
                2, Moradabad.
              </li>
              <li>
                <strong>A visible portfolio,</strong> including The Buyzaar
                Mart, PS Decor, Vasterior, Alluring Glimpses, KDEDU and
                HerbsFox.
              </li>
              <li>
                <strong>Plain-language advice,</strong> including honest
                guidance on what you can skip.
              </li>
              <li>
                <strong>Flexible engagement,</strong> from a single project to
                continuing support.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Start With the Right First Step
            </h3>

            <p>
              Not sure where to begin? Tell us about your business, and we will
              suggest a sensible first step. Call{" "}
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
                  1. What IT services does Zentrix Infotech offer in Moradabad?
                </h4>
                <p>
                  We offer web development, UI/UX design, mobile apps, custom
                  software, cloud solutions and digital marketing.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  2. Where is your office?
                </h4>
                <p>12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001.</p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  3. Which service should a new business start with?
                </h4>
                <p>
                  A simple, mobile-friendly website with clear contact options
                  and a Google Business Profile.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  4. When should I invest in custom software?
                </h4>
                <p>
                  When repeated manual tasks, such as billing or stock
                  tracking, waste significant time.
                </p>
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
                  6. Can you handle design, development and marketing together?
                </h4>
                <p>Yes. One team can cover all three.</p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  7. Do you work with small businesses?
                </h4>
                <p>
                  Yes. We work with startups, small businesses and larger
                  organisations.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  8. Do you offer support after launch?
                </h4>
                <p>
                  Yes. We provide maintenance and support once your project
                  goes live.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  9. How is the cost decided?
                </h4>
                <p>
                  It depends on scope, design, integrations, timeline and
                  ongoing needs.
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
              currentSlug="/it-services-moradabad"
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