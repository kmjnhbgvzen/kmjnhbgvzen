import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const h4Class = "text-lg font-semibold text-gray-900";
const linkClass = "text-blue-600 hover:underline";
const ulClass = "ml-4 list-disc space-y-2";

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              IT Service in Moradabad: Choose the Right Service for Your
              Business
            </h2>

            <p>
              Most Moradabad business owners do not wake up wanting &ldquo;IT
              service.&rdquo; They want more enquiries, faster billing, fewer
              manual errors, or a website that looks as good as their product.
              IT service is simply the technology work that gets you there.
            </p>

            <p>
              Zentrix Infotech is an IT company based in Buddhi Vihar Phase 2,
              Moradabad. We help local businesses and startups with websites,
              software, mobile apps, UI/UX design, cloud solutions and digital
              marketing. Our homepage shows a 4.7/5 rating, 250+ projects and
              270+ clients.
            </p>

            <p>
              This page does not just list services. It helps you decide which
              one to start with.
            </p>

            <h3 className={h3Class}>
              What Does IT Service Mean for a Moradabad Business?
            </h3>

            <p>
              IT service covers any technology work that helps a business run,
              sell or grow. For most small and mid-sized companies in
              Moradabad, that means five things:
            </p>

            <ul className={ulClass}>
              <li>
                A website that shows your business clearly and brings
                enquiries.
              </li>
              <li>
                Software that replaces registers, spreadsheets and repeated
                manual work.
              </li>
              <li>
                A mobile app when customers or staff need to use your service
                on a phone.
              </li>
              <li>
                A cloud setup that keeps your data and applications secure and
                available.
              </li>
              <li>Digital marketing that helps the right people find you.</li>
            </ul>

            <p>
              Moradabad has a mix of exporters, manufacturers, clinics,
              schools, retailers and service businesses. Their needs differ, so
              one fixed package rarely fits everyone. A good IT partner starts
              with your problem, not with a product list.
            </p>

            <h3 className={h3Class}>Six IT Services We Offer in Moradabad</h3>

            <h4 className={h4Class}>1. Web Development</h4>
            <p>
              A website is often the first place a buyer, patient or parent
              checks you. We build custom websites and web applications that
              load quickly, work on mobile and make it easy to call, message or
              book. Typical projects include business websites, e-commerce
              stores, portals and catalogue sites.
            </p>

            <h4 className={h4Class}>2. UI/UX Design</h4>
            <p>
              Design decides whether a visitor stays or leaves. Our UI/UX
              service focuses on clear layouts, simple navigation and
              interfaces people can use without help. It suits new websites,
              redesigns, apps and dashboards.
            </p>

            <h4 className={h4Class}>3. Mobile App Development</h4>
            <p>
              If your customers order, book or track something repeatedly, an
              app can help. We build native and cross-platform apps for Android
              and iOS. We will tell you honestly if a good mobile website is
              enough for now.
            </p>

            <h4 className={h4Class}>4. Software Development</h4>
            <p>
              Custom software suits businesses that have outgrown spreadsheets.
              Examples include billing and inventory tools, customer
              management, internal dashboards and workflow systems. The aim is
              less manual work and fewer errors.
            </p>

            <h4 className={h4Class}>5. Cloud Solutions</h4>
            <p>
              Cloud services give your website or software room to grow, with
              better performance, security and business continuity. This
              matters once real customers and real data depend on your system.
            </p>

            <h4 className={h4Class}>6. Digital Marketing</h4>
            <p>
              A good website needs visitors. Our digital marketing service
              covers SEO, local search, social media and paid campaigns, so
              people searching in Moradabad and beyond can find you.
            </p>

            <h3 className={h3Class}>
              Which IT Service Should You Start With?
            </h3>

            <p>
              Use this guide as a starting point. Every business is different,
              so treat it as a conversation opener, not a rule.
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Exporters and handicraft businesses.</strong> Foreign
                buyers judge you online before they write to you. Start with a
                professional website with a proper product catalogue, enquiry
                or RFQ forms and SEO. Our{" "}
                <Link
                  href="/blog/export-website-development-for-exporters"
                  className={linkClass}
                >
                  blog on export website development
                </Link>{" "}
                explains this in detail. Add software later for order and stock
                tracking.
              </li>
              <li>
                <strong>Clinics and hospitals.</strong> Patients search,
                compare and then call. Start with a clear website with easy
                appointment booking, then add local SEO and review management.
                We have worked with healthcare clients, and Jigyasa
                Hospital&rsquo;s feedback on our homepage mentions easier
                appointment booking and a steady rise in patient enquiries from
                Google and social media.
              </li>
              <li>
                <strong>Schools and colleges.</strong> Parents and students
                need information fast. Start with a well-organized website,
                admissions pages and later a portal or app. Our work for Kamla
                Devi Group of Institutions (KDEDU) is an education example.
              </li>
              <li>
                <strong>Retail and local shops.</strong> Start with digital
                marketing and a simple online store. Ahlawat Pharmacy&rsquo;s
                feedback on our homepage describes growing orders and footfall
                after search and social campaigns began. Our Buyzaar Mart
                project shows a larger retail and franchise platform.
              </li>
              <li>
                <strong>Real estate and building materials.</strong> Lead
                generation comes first. A strong website, local SEO and
                targeted campaigns usually work best. Park Square and Jai
                Balaji Bath and Tiles both mention better local visibility and
                steady enquiries from our marketing work.
              </li>
              <li>
                <strong>Hospitality, interiors and events.</strong> Your work
                is visual, so design leads. Start with a polished portfolio
                website, as we did for Vasterior, Alluring Glimpses and PS
                Decor. Kairvi Fort Resort credits the site and campaigns for a
                boost in bookings during peak seasons.
              </li>
              <li>
                <strong>Startups.</strong> Start small. A focused website or a
                first working version of your product is better than a big
                build you have not tested. Expand once real users give
                feedback.
              </li>
            </ul>

            <h3 className={h3Class}>How We Work: From First Call to Launch</h3>

            <p>
              A clear process keeps IT projects from drifting. Ours has six
              steps.
            </p>

            <ol className="ml-4 list-decimal space-y-2">
              <li>
                <strong>Discovery call.</strong> You explain your business,
                your problem and your timeline. We listen first.
              </li>
              <li>
                <strong>Requirement and scope.</strong> We write down what will
                be built, what will not, and what we need from you.
              </li>
              <li>
                <strong>Plan and design.</strong> You see the structure and
                design before development begins.
              </li>
              <li>
                <strong>Build and review.</strong> We develop in stages so you
                can check progress, not wait for a surprise.
              </li>
              <li>
                <strong>Testing and launch.</strong> We test on real devices,
                fix issues and go live.
              </li>
              <li>
                <strong>Support and growth.</strong> After launch we can help
                with updates, hosting, SEO and marketing.
              </li>
            </ol>

            <p>
              Being in Moradabad helps. You can meet us at our Buddhi Vihar
              office, and we also work with clients by phone, WhatsApp and
              video call.
            </p>

            <h3 className={h3Class}>Proof You Can Check</h3>

            <p>We would rather you verify us than simply trust us.</p>

            <ul className={ulClass}>
              <li>
                Look at our{" "}
                <Link href="/portfolio" className={linkClass}>
                  portfolio
                </Link>{" "}
                and open the live websites.
              </li>
              <li>
                Read the client feedback on our homepage, which covers
                healthcare, retail, education, hospitality, real estate and
                e-commerce.
              </li>
              <li>Ask us for references that are relevant to your industry.</li>
              <li>Ask to see a sample plan or proposal before you commit.</li>
            </ul>

            <h3 className={h3Class}>Readiness Checklist Before You Call</h3>

            <p>
              You do not need a technical brief. If you can answer these
              questions, our first conversation will be productive:
            </p>

            <ul className={ulClass}>
              <li>What is the one problem you most want solved this quarter?</li>
              <li>
                Who are your customers, and where do they look for you today?
              </li>
              <li>
                Do you have a logo, product photos and basic business content
                ready?
              </li>
              <li>
                What do you already use: a website, social pages, billing
                software, spreadsheets?
              </li>
              <li>What timeline and budget range are you comfortable discussing?</li>
            </ul>

            <p>
              Do not worry if you are unsure about some of these. Figuring them
              out together is part of our job.
            </p>

            <h3 className={h3Class}>
              Common IT Mistakes Moradabad Businesses Should Avoid
            </h3>

            <ul className={ulClass}>
              <li>
                <strong>Buying everything at once.</strong> Start with the
                service that solves your biggest problem, then add more.
              </li>
              <li>
                <strong>Choosing only on price.</strong> Compare scope, support
                and what happens after launch.
              </li>
              <li>
                <strong>Skipping mobile.</strong> Most local customers will see
                your site on a phone.
              </li>
              <li>
                <strong>Forgetting ownership.</strong> Make sure you own your
                domain, content and code, with access to your accounts.
              </li>
              <li>
                <strong>Ignoring maintenance.</strong> Websites and software
                need regular updates and backups.
              </li>
              <li>
                <strong>Launching without tracking.</strong> Without tracking,
                you will not know which service is actually working.
              </li>
            </ul>

            <h3 className={h3Class}>
              Why Choose Zentrix Infotech for IT Service in Moradabad
            </h3>

            <ul className={ulClass}>
              <li>A Moradabad-based team you can meet in person.</li>
              <li>
                Six services under one roof, so your website, software, app,
                cloud setup and marketing work together.
              </li>
              <li>
                A 4.7/5 rating, 250+ projects and 270+ clients across
                industries.
              </li>
              <li>
                Plain-language communication, with clear scope before work
                begins.
              </li>
              <li>
                Affordable, scope-based solutions built around your priorities.
              </li>
            </ul>

            <h3 className={h3Class}>Talk to Us About Your IT Service Needs</h3>

            <p>
              Tell us what you want to fix or grow, and we will suggest the
              right first step.
            </p>

            <ul className="space-y-2">
              <li>📍 12/11, Buddhi Vihar Phase 2, Moradabad, Uttar Pradesh 244001</li>
              <li>
                📞{" "}
                <a href="tel:+917248800839" className={linkClass}>
                  +91 72488 00839
                </a>
              </li>
              <li>
                💬 WhatsApp:{" "}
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
                ✉️{" "}
                <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                  info@zentrixinfotech.com
                </a>
              </li>
            </ul>

            <h3 className={h3Class}>Frequently Asked Questions</h3>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  1. What IT services do you offer in Moradabad?
                </h4>
                <p>
                  Web development, UI/UX design, mobile apps, software
                  development, cloud solutions and digital marketing.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  2. Which IT service should a small business start with?
                </h4>
                <p>
                  Usually a clear mobile-friendly website with local SEO. Add
                  software or an app once you have a real need.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  3. Do you work with startups?
                </h4>
                <p>
                  Yes. We help startups begin with a focused first version and
                  grow as they learn from users.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  4. Can I meet your team in Moradabad?
                </h4>
                <p>
                  Yes. Our office is at Buddhi Vihar Phase 2, Moradabad. Call
                  or WhatsApp to fix a time.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  5. How much does an IT service cost?
                </h4>
                <p>
                  It depends on scope, features and timeline. Share your
                  requirement and we will give a clear quote.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  6. Do you build mobile apps for Android and iOS?
                </h4>
                <p>
                  Yes. We build native and cross-platform apps for both
                  platforms.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  7. Do you offer cloud solutions?
                </h4>
                <p>
                  Yes. We help with cloud deployment and migration for better
                  performance, security and continuity.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  8. Will I own my website after it is built?
                </h4>
                <p>
                  You should always own your domain, content and accounts. We
                  confirm this in the scope before starting.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  9. Do you provide support after launch?
                </h4>
                <p>
                  Yes. We can help with updates, hosting, SEO and marketing
                  after your project goes live.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  10. How do I get started?
                </h4>
                <p>
                  Call +91 72488 00839, WhatsApp +91 63970 36898 or email
                  info@zentrixinfotech.com.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/it-service-moradabad"
            />
          </div>
        </div>

        <div className="order-2 w-full p-4 sm:p-8 lg:sticky lg:top-32 lg:order-2 lg:w-[480px] lg:self-start xl:w-[500px]">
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