import Link from "next/link";
import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const faqs = [
  {
    q: "What does mobile app development in Moradabad include?",
    a: "It covers planning, UI/UX design, development, testing, store launch and support for Android and iOS apps.",
  },
  {
    q: "Do you build Android and iOS apps?",
    a: "Yes. We build native and cross-platform apps for both Android and iOS.",
  },
  {
    q: "Should I build a native or cross-platform app?",
    a: "Cross-platform suits most business apps. Native suits apps needing top performance or deep phone features. We advise after reviewing your goals.",
  },
  {
    q: "How much does an app cost?",
    a: "Cost depends on features, platforms, design and integrations. Share your idea and we will provide a clear written estimate.",
  },
  {
    q: "How long does it take to build an app?",
    a: "Timelines depend on scope. A focused first version takes less time than a large multi-feature app. We confirm a schedule after scoping.",
  },
  {
    q: "Can you build an app for my small business?",
    a: "Yes. We start with the most useful features and expand later, so you do not overspend at the beginning.",
  },
  {
    q: "Will you help publish my app on Google Play and the App Store?",
    a: "Yes. We guide the submission. Final approval is decided by Google and Apple.",
  },
  {
    q: "Do you provide support after launch?",
    a: "We discuss post-launch support and updates at the start, so the plan is clear before development begins.",
  },
  {
    q: "Can I see examples of your work?",
    a: "Yes. Visit our portfolio, and ask us for examples and references relevant to your kind of app.",
  },
];

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const ulClass = "ml-4 list-disc space-y-2";

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Mobile App Development in Moradabad
            </h2>

            <p>
              A smartphone is now the first screen your customers reach for.
              They search on it, compare on it, pay on it and message on it. For
              a business in Moradabad, whether you export brass and handicrafts,
              run a clinic, manage a school or supply retailers across Uttar
              Pradesh, a well-built mobile app can turn that habit into orders,
              bookings and repeat customers.
            </p>

            <p>
              Zentrix Infotech helps businesses plan, design and build mobile
              apps for Android and iOS. Our office is at 12/11, Buddhi Vihar
              Phase 2, Moradabad, so you can sit across a table from the team
              that builds your app. This page explains what mobile app
              development involves, which app ideas suit Moradabad businesses,
              how we work, and what to check before you invest.
            </p>

            <h3 className={h3Class}>
              Why Moradabad Businesses Are Choosing Mobile Apps
            </h3>

            <p>
              Moradabad is known for its export and handicraft trade, and the
              city is also growing in healthcare, education and retail. Across
              these sectors, three shifts are pushing owners towards apps.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Customers expect speed.</strong> A repeat buyer wants to
                reorder in two taps, not scroll through a long catalogue or wait
                for a call back.
              </li>
              <li>
                <strong>Teams work in the field.</strong> Sales staff, delivery
                executives and supervisors need to update orders and records
                from the road, not at the end of the day.
              </li>
              <li>
                <strong>Direct relationships pay off.</strong> An app on a
                customer&apos;s home screen lets you send updates, reminders and
                offers without starting from zero every time.
              </li>
            </ul>

            <p>
              An app is not right for every business, though. A good partner
              will tell you honestly when a mobile-friendly website or a simple
              WhatsApp flow is enough for now, and when a full app is worth
              building.
            </p>

            <h3 className={h3Class}>Our Mobile App Development Services</h3>

            <p>
              Zentrix Infotech offers native and cross-platform mobile
              applications for iOS and Android, supported by the other services
              a real app needs.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Android app development:</strong> apps built for Android
                phones and tablets.
              </li>
              <li>
                <strong>iOS app development:</strong> apps built for iPhone and
                iPad users.
              </li>
              <li>
                <strong>Cross-platform apps:</strong> one project that serves
                both Android and iOS, a practical route when you want to reach
                both audiences with a manageable budget.
              </li>
              <li>
                <strong>UI/UX design:</strong> screens and user flows designed
                and approved before development starts.
              </li>
              <li>
                <strong>Software and cloud support:</strong> admin panels,
                databases, dashboards and cloud hosting, so the app has a
                dependable system behind it.
              </li>
              <li>
                <strong>Integrations:</strong> payments, maps, notifications and
                your existing software, where your project needs them.
              </li>
            </ul>

            <h3 className={h3Class}>App Ideas That Suit Moradabad Businesses</h3>

            <p>
              The best app solves one clear problem for one clear group of
              users. Here are practical starting points by sector.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses.</strong> A
                catalogue app with product photos, enquiry and quotation
                requests, order status updates for repeat buyers, and a simple
                view for your sales team to track follow-ups.
              </li>
              <li>
                <strong>Hospitals and clinics.</strong> Appointment booking,
                doctor profiles, visit reminders and easy access to reports.
                Booking should take seconds, and patient data must be handled
                with care. Our work on a hospital website, where easy
                appointment booking was a key goal, shows how much simple
                booking matters to patients.
              </li>
              <li>
                <strong>Schools, colleges and coaching centres.</strong> A
                parent and student app for notices, attendance, timetables, fee
                reminders and results, replacing scattered messages and paper
                circulars.
              </li>
              <li>
                <strong>Retail, distribution and franchise brands.</strong>{" "}
                Ordering, delivery tracking, loyalty points, store locators and
                franchise reporting. Our portfolio includes a retail franchise
                platform with multi-category ordering and delivery management,
                which gives us useful experience of how these workflows connect.
              </li>
              <li>
                <strong>Real estate and construction.</strong> Project listings,
                brochures, site visit booking and lead capture, so enquiries
                reach your team quickly.
              </li>
              <li>
                <strong>Food, bakery and service businesses.</strong> Online
                ordering, slot booking, loyalty rewards and push offers that
                bring customers back.
              </li>
              <li>
                <strong>Startups.</strong> A focused first version, often called
                an MVP, that tests your idea with real users before you build
                everything.
              </li>
            </ul>

            <h3 className={h3Class}>
              Native, Cross-Platform or Web App: Which Should You Choose?
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Native apps</strong> are built separately for Android
                and iOS. They suit projects that need the smoothest performance
                or heavy use of phone features such as the camera, sensors or
                background tasks.
              </li>
              <li>
                <strong>Cross-platform apps</strong> use one shared build for
                both platforms. They usually suit business apps, catalogues,
                booking and ordering tools, and startups that want to launch on
                both stores sooner.
              </li>
              <li>
                <strong>Web apps</strong> run in a browser and need no store
                download. They suit internal tools and simple services where
                installing an app is not essential.
              </li>
            </ul>

            <p>
              The right answer depends on your users, your features and your
              plan for growth. We recommend one after understanding your goals,
              not before.
            </p>

            <h3 className={h3Class}>How We Build Your App</h3>

            <ol className="ml-4 list-decimal space-y-2">
              <li>
                <strong>Discovery call.</strong> We learn about your business,
                your users and the problem you want to solve.
              </li>
              <li>
                <strong>Scope and feature list.</strong> We agree what goes into
                version one and what can wait.
              </li>
              <li>
                <strong>UI/UX design.</strong> You review screens and a
                clickable flow before any code is written.
              </li>
              <li>
                <strong>Development in stages.</strong> You see progress through
                regular demos and can give feedback early.
              </li>
              <li>
                <strong>Testing.</strong> We test on different phones and screen
                sizes and fix issues before launch.
              </li>
              <li>
                <strong>Launch.</strong> We guide the submission to Google Play
                and the App Store. Final approval rests with Google and Apple.
              </li>
              <li>
                <strong>Support and updates.</strong> Apps need updates as
                phones and users change, so we discuss post-launch support at
                the start.
              </li>
            </ol>

            <h3 className={h3Class}>Features Worth Planning Early</h3>

            <ul className={ulClass}>
              <li>Simple sign-up with a mobile number and OTP</li>
              <li>Push notifications for orders, bookings and reminders</li>
              <li>Secure online payments, where your business needs them</li>
              <li>Search, filters and clear product or service pages</li>
              <li>An admin panel so your team can manage content and orders</li>
              <li>Hindi and English options, where your customers prefer them</li>
              <li>Smooth performance on average phones and slower mobile networks</li>
              <li>Analytics, so you can see what users actually do</li>
            </ul>

            <h3 className={h3Class}>What Affects the Cost of an App</h3>

            <p>
              Every app is different, so we prefer to quote after understanding
              your scope. The main cost drivers are:
            </p>

            <ul className={ulClass}>
              <li>The number and complexity of screens and features</li>
              <li>Android only, iOS only, or both</li>
              <li>Custom design versus a simpler layout</li>
              <li>The backend, admin panel and database behind the app</li>
              <li>Integrations such as payments, maps and messaging</li>
              <li>
                Third-party charges, including store accounts, SMS services and
                payment gateway fees
              </li>
              <li>Ongoing support, hosting and updates after launch</li>
            </ul>

            <p>
              A short written scope with a phased plan is the best way to
              control cost. Build the essentials first, then grow based on real
              user feedback.
            </p>

            <h3 className={h3Class}>Why Work With Zentrix Infotech</h3>

            <ul className={ulClass}>
              <li>
                <strong>Experience you can check.</strong> Our homepage shows a
                4.7 out of 5 rating, 250+ projects and 270+ clients across
                industries.
              </li>
              <li>
                <strong>A local team.</strong> Our Moradabad office makes
                meetings, workshops and quick reviews easy. We also work with
                clients remotely.
              </li>
              <li>
                <strong>Everything under one roof.</strong> Design, web,
                software, cloud and digital marketing are available together, so
                your app can be launched and promoted with one connected plan.
              </li>
              <li>
                <strong>Client feedback that matters.</strong> Clients describe
                our work as professional, easy to use and well organised, and
                several mention steady enquiries after our marketing support.
              </li>
              <li>
                <strong>Honest guidance.</strong> Ask us for relevant examples
                and references for the kind of app you want. We would rather you
                decide with clear information.
              </li>
            </ul>

            <h3 className={h3Class}>Mistakes to Avoid</h3>

            <ul className={ulClass}>
              <li>Packing every idea into version one</li>
              <li>Skipping design and jumping straight to coding</li>
              <li>Ignoring low-end phones and slow networks</li>
              <li>Having no plan to promote the app after launch</li>
              <li>Forgetting updates, security fixes and support</li>
              <li>Not confirming who owns the code, designs and store accounts</li>
            </ul>

            <h3 className={h3Class}>Start Your App Project in Moradabad</h3>

            <p>
              Tell us what you want your app to do and who will use it. We will
              help you shape the idea, choose the right approach and plan a
              first version.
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
              {faqs.map((item, index) => (
                <div key={item.q}>
                  <h4 className="mb-3 font-semibold text-gray-900">
                    {index + 1}. {item.q}
                  </h4>
                  <p>{item.a}</p>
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
                  to book a free discussion.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-gray-200 bg-gray-50 p-4">
              <h3 className="mb-3 text-lg font-semibold text-gray-900 sm:text-xl">
                Related Services
              </h3>

              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <Link href="/mobile-app-development-company" className={linkClass}>
                    Mobile App Development Company
                  </Link>
                </li>
                <li>
                  <Link href="/android-app-development-company" className={linkClass}>
                    Android App Development Company
                  </Link>
                </li>
                <li>
                  <Link href="/ios-app-development-company" className={linkClass}>
                    iOS App Development Company
                  </Link>
                </li>
                <li>
                  <Link href="/flutter-app-development-company" className={linkClass}>
                    Flutter App Development Company
                  </Link>
                </li>
                <li>
                  <Link
                    href="/moradabad/website-development-company-in-moradabad"
                    className={linkClass}
                  >
                    Website Development Company in Moradabad
                  </Link>
                </li>
                <li>
                  <Link
                    href="/moradabad/digital-marketing-company-in-moradabad"
                    className={linkClass}
                  >
                    Digital Marketing Company in Moradabad
                  </Link>
                </li>
              </ul>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/mobile-app-development-company-in-moradabad"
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