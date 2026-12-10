import React from "react";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              Affordable Web Development Agency for Moradabad Clients
            </h1>

            <p>
              Many business owners in Moradabad ask the same question before
              they build a website: who should I trust with my money? A
              freelancer may charge less but can disappear. A big city company
              may look impressive but feel distant and costly. A local agency
              that explains things clearly, charges fairly and stays available
              can be the most practical choice.
            </p>

            <p>
              Zentrix Infotech is a web development agency in Moradabad, Uttar
              Pradesh. We have delivered 250+ projects for 270+ clients and hold
              a 4.7 out of 5 rating. This page explains how our agency works
              for clients who want a good website at a fair cost, and how you
              can judge any agency before you spend your money.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Affordable Really Means for a Client
            </h2>

            <p>
              Affordable does not mean the lowest quote. It means getting good
              value for what you spend. A website that costs a little less but
              loads slowly, looks copied or breaks after a month is not
              affordable. You pay twice.
            </p>

            <p>A truly affordable agency helps you in four ways:</p>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Clear scope.</strong> You know what you get before work
                begins.
              </li>
              <li>
                <strong>Right size.</strong> You pay for what your business
                needs now, not for extras you will never use.
              </li>
              <li>
                <strong>Reliable delivery.</strong> The project finishes with a
                quality result and no surprise bills.
              </li>
              <li>
                <strong>Support afterwards.</strong> Help is available when you
                need a change or a fix.
              </li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Agency, Freelancer or In-House: A Simple Comparison
            </h2>

            <h3 className="text-lg font-semibold text-gray-900">Freelancer</h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>Often a lower quoted price</li>
              <li>One person handles design, development and testing</li>
              <li>Availability can depend on that one person</li>
              <li>Support after launch may be uncertain</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-900">
              In-house developer
            </h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>Full-time focus on your business</li>
              <li>Salary, equipment and management cost every month</li>
              <li>
                One person&apos;s skills may not cover design, development and
                marketing
              </li>
              <li>Hard for a small business to keep busy all year</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-900">Agency</h3>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                A team covers design, development, testing and project
                management
              </li>
              <li>A planned process and a single point of contact</li>
              <li>Continuity, since the work does not depend on one person</li>
              <li>Ongoing support and the option to add marketing</li>
            </ul>

            <p>
              For most small and growing businesses, an agency offers a balanced
              mix of cost, quality and reliability. Freelancers can be a good
              fit for very small, simple tasks, and in-house teams make sense
              for large, constant workloads. We will tell you honestly which
              option suits your project.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Our Agency Team Does for You
            </h2>

            <p>
              A website project needs several skills working together. In an
              agency, different people take care of each part:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Project coordination.</strong> One person keeps your
                project on schedule and answers your questions.
              </li>
              <li>
                <strong>UI/UX design.</strong> Layouts and user journeys that
                make your site easy to understand.
              </li>
              <li>
                <strong>Web development.</strong> Building the pages and
                features, with attention to speed and security basics.
              </li>
              <li>
                <strong>Testing.</strong> Checking forms, links, speed and
                different devices before launch.
              </li>
              <li>
                <strong>SEO basics.</strong> Setting clean titles, descriptions
                and structure.
              </li>
              <li>
                <strong>Support.</strong> Updates, fixes and improvements after
                launch.
              </li>
              <li>
                <strong>Digital marketing.</strong> Optional help to bring
                visitors and enquiries once the site is live.
              </li>
            </ul>

            <p>
              You get this range of skills without hiring each person yourself.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Web Development Services
            </h2>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                Business websites for companies, shops, clinics, institutes and
                service providers
              </li>
              <li>Custom websites designed around your brand and goals</li>
              <li>
                Ecommerce stores with catalogues, ordering and payment support
              </li>
              <li>Web applications such as booking tools, portals and dashboards</li>
              <li>Landing pages for ads, launches and offers</li>
              <li>Website redesign for old, slow or outdated sites</li>
              <li>UI/UX design for clear, easy layouts</li>
              <li>Mobile apps for iOS and Android</li>
              <li>Cloud solutions for hosting and scalable setups</li>
              <li>SEO and digital marketing to help customers find you</li>
              <li>Maintenance and support after launch</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What You Can Get Within a Modest Budget
            </h2>

            <p>
              You do not need to build everything at once. A practical first
              version often includes:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              <li>A clean, professional design that matches your brand</li>
              <li>Core pages such as home, services or products, about and contact</li>
              <li>Mobile-friendly layout</li>
              <li>Enquiry form with call and WhatsApp buttons</li>
              <li>Basic SEO setup</li>
              <li>Google Maps and business details</li>
              <li>Easy content updates</li>
              <li>Testing and launch support</li>
            </ul>

            <p>
              Later, as your business grows, you can add an online store,
              booking, customer accounts, more pages, blog content or marketing
              campaigns. We structure the first version so that these additions
              do not mean starting over.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              A Fair-Pricing Checklist for Any Agency
            </h2>

            <p>
              Use these questions before you choose an agency, including us.
            </p>

            <ol className="ml-4 list-decimal space-y-2">
              <li>
                <strong>Is the scope in writing?</strong> You should see the
                pages, features and deliverables listed.
              </li>
              <li>
                <strong>What is included and what costs extra?</strong> Ask
                about content writing, photos, product uploads, hosting, domain,
                revisions and training.
              </li>
              <li>
                <strong>Are there any recurring costs?</strong> Domain, hosting,
                maintenance and third-party tools may have yearly or monthly
                charges. These should be explained clearly.
              </li>
              <li>
                <strong>How are payments structured?</strong> Many projects use
                staged payments linked to progress. Agree this in writing before
                work starts.
              </li>
              <li>
                <strong>How many revisions are included?</strong> Clear limits
                prevent confusion and delays.
              </li>
              <li>
                <strong>Who owns the website and content?</strong> You should
                own it. Ask to see this in writing.
              </li>
              <li>
                <strong>What support is available after launch?</strong> Check
                what is covered and for how long.
              </li>
              <li>
                <strong>Can you see real work?</strong> Ask for live websites
                you can open and test.
              </li>
              <li>
                <strong>Who will work on your project?</strong> Ask whether you
                will speak to the team, not only a salesperson.
              </li>
              <li>
                <strong>Can they explain things simply?</strong> If you cannot
                follow the proposal, ask again. Good agencies explain clearly.
              </li>
            </ol>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              How We Keep Costs Fair
            </h2>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Plan first.</strong> Clear requirements prevent costly
                changes in the middle of a project.
              </li>
              <li>
                <strong>Start lean.</strong> A focused first version saves
                money, and more can be added later.
              </li>
              <li>
                <strong>Reuse proven building blocks.</strong> Tested components
                for forms, galleries and layouts save time without making your
                site look generic.
              </li>
              <li>
                <strong>Design once for every screen.</strong> A single
                responsive site works on phones, tablets and desktops.
              </li>
              <li>
                <strong>Make updates easy.</strong> You can change text, images
                and offers without paying for every small edit.
              </li>
              <li>
                <strong>Be honest about needs.</strong> We tell you when a
                simpler option will serve you well.
              </li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Process for Moradabad Clients
            </h2>

            <ol className="ml-4 list-decimal space-y-2">
              <li>
                <strong>Discovery call.</strong> We learn about your business,
                customers and goals in plain language.
              </li>
              <li>
                <strong>Scope and quote.</strong> You receive a clear list of
                pages, features, timeline and cost.
              </li>
              <li>
                <strong>Design.</strong> You review layouts for desktop and
                mobile and give feedback.
              </li>
              <li>
                <strong>Development.</strong> We build in stages and keep you
                updated.
              </li>
              <li>
                <strong>Testing.</strong> We check speed, forms, links and
                different devices.
              </li>
              <li>
                <strong>Launch.</strong> We take the site live and show you how
                to manage it.
              </li>
              <li>
                <strong>Support.</strong> We stay available for updates, fixes
                and new features.
              </li>
            </ol>

            <p>
              You approve each stage, which keeps you in control of both the
              result and the spend.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Our Commitments to Clients
            </h2>

            <p>These are the working principles we follow on every project.</p>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Plain communication.</strong> We explain choices in
                simple words.
              </li>
              <li>
                <strong>Written scope.</strong> You know what you are getting
                before we begin.
              </li>
              <li>
                <strong>Regular updates.</strong> You are not left guessing
                about progress.
              </li>
              <li>
                <strong>Your ownership.</strong> We agree in writing that the
                website and content belong to your business.
              </li>
              <li>
                <strong>Careful handling of access.</strong> We handle your
                logins and files with care and hand over everything at the end.
              </li>
              <li>
                <strong>Honest advice.</strong> We recommend what fits your
                needs, even when it is smaller than the biggest option.
              </li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Work You Can See
            </h2>

            <p>
              Our portfolio shows the range of projects we handle. The Buyzaar
              Mart is a retail franchise platform with a multi-category online
              store, delivery management and franchise operations. PS Decor
              presents wedding and event design. Vasterior and Alluring Glimpses
              showcase interior design studios. KDEDU serves an education group,
              and HerbsFox sells herbs, spices and wellness products online.
              Clients such as Morning Bites, Southern Palate, Kairvi Fort Resort
              and Jigyasa Hospital have shared feedback about their websites,
              describing them as easy to use, elegant and professional. We
              invite you to open these sites and judge the quality yourself.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Websites for Moradabad Businesses
            </h2>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Exporters and manufacturers.</strong> Catalogues,
                specification pages and quote forms for buyers.
              </li>
              <li>
                <strong>Hospitals and clinics.</strong> Service pages, doctor
                profiles and appointment options.
              </li>
              <li>
                <strong>Schools and institutes.</strong> Admission details,
                courses and notices in one place.
              </li>
              <li>
                <strong>Retailers and ecommerce sellers.</strong> Online
                catalogues, ordering and payment support.
              </li>
              <li>
                <strong>Restaurants and food brands.</strong> Menus, photos and
                ordering options.
              </li>
              <li>
                <strong>Interior, wedding and event businesses.</strong>{" "}
                Portfolio galleries and enquiry forms.
              </li>
              <li>
                <strong>Real estate and service businesses.</strong> Project
                pages, listings and enquiry forms.
              </li>
              <li>
                <strong>Startups.</strong> A credible first website that can
                grow with the business.
              </li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What We Need From You
            </h2>

            <ul className="ml-4 list-disc space-y-2">
              <li>Your business name, logo and brand colours</li>
              <li>A short description of your business and services</li>
              <li>Photos of your shop, products, team or work</li>
              <li>Contact details and working hours</li>
              <li>Customer testimonials, if you have them</li>
              <li>Examples of websites you like</li>
              <li>Your budget range and target launch date</li>
            </ul>

            <p>
              If you are not ready with everything, we can guide you on what to
              collect first.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              What Affects the Cost
            </h2>

            <p>
              We quote after understanding your needs, because every project is
              different. The main factors are:
            </p>

            <ul className="ml-4 list-disc space-y-2">
              <li>Number of pages and features</li>
              <li>Custom design versus a simpler layout</li>
              <li>Ecommerce, booking or login features</li>
              <li>Content writing, photos and product uploads</li>
              <li>Integrations with payment, delivery or other tools</li>
              <li>Maintenance and support after launch</li>
            </ul>

            <p>
              Tell us your budget honestly, and we will recommend what to build
              first for the best value.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Why Choose Zentrix in Moradabad
            </h2>

            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong>Local office.</strong> Meet us at 12/11, Buddhi Vihar
                Phase 2, Moradabad, Uttar Pradesh 244001.
              </li>
              <li>
                <strong>Experience.</strong> 250+ projects, 270+ clients and a
                4.7 out of 5 rating.
              </li>
              <li>
                <strong>One agency, many skills.</strong> Web development,
                UI/UX, mobile apps, software, cloud and digital marketing
                together.
              </li>
              <li>
                <strong>Plain communication.</strong> No heavy jargon, only
                clear explanations.
              </li>
              <li>
                <strong>Support after launch.</strong> Help is available
                whenever you need it.
              </li>
            </ul>

            <p>
              Call{" "}
              <a
                href="tel:+917248800839"
                className="text-blue-600 hover:underline"
              >
                +91 72488 00839
              </a>
              , message us on WhatsApp at{" "}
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
              </a>
              . Tell us about your business and we will suggest a practical,
              fairly priced plan.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  1. What does an affordable web development agency mean?
                </h3>
                <p>
                  It means fair value: a clear scope, quality work and support,
                  not just the lowest price.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  2. Is an agency better than a freelancer?
                </h3>
                <p>
                  An agency offers a team, a planned process and continuity.
                  Freelancers can suit very small tasks.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  3. Can I start with a small budget?
                </h3>
                <p>
                  Yes. We build an essential first version and add features as
                  your business grows.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  4. How do I know what I am paying for?
                </h3>
                <p>
                  We give a written scope listing pages, features and what
                  costs extra.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  5. How long does a website take?
                </h3>
                <p>
                  It depends on size and features. We confirm the timeline in
                  your quote.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  6. Will I own my website?
                </h3>
                <p>
                  Yes. We agree ownership of the website and content in
                  writing.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  7. Will the website work on mobile phones?
                </h3>
                <p>
                  Yes. We design and test every site for phones, tablets and
                  desktops.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  8. Do you provide support after launch?
                </h3>
                <p>
                  Yes. We offer maintenance, updates and help whenever you need
                  them.
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  9. Can you also help with SEO and marketing?
                </h3>
                <p>
                  Yes. We offer SEO and digital marketing along with web
                  development.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/affordable-web-development-agency-moradabad"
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