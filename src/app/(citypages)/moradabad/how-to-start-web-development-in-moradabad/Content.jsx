import Link from "next/link";
import LandingEnquiry from "@/components/LandingEnquiry";
import RecentBlog from "@/components/RecentBlog";
import CityInternalLinks from "@/components/CityInternalLinks";

const linkClass = "text-blue-600 hover:underline";
const h3Class = "text-xl font-semibold text-gray-900 sm:text-2xl";
const ulClass = "ml-4 list-disc space-y-2";
const olClass = "ml-4 list-decimal space-y-2";
const faqQ = "mb-3 font-semibold text-gray-900";

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1 lg:border-r lg:border-gray-100">
          <div className="max-w-4xl space-y-8 leading-relaxed text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
              How to Start Web Development in Moradabad: A Step-by-Step Guide
              for Business Owners
            </h2>

            <p>
              You know you need a website, or a better one, but you are not sure
              where to begin. Should you pick a designer first? Decide on a
              budget? Write the content? Buy a domain? Many Moradabad business
              owners lose weeks, or months, because the starting line feels
              unclear.
            </p>

            <p>
              This guide gives you a simple path from &quot;I need a
              website&quot; to a launched, working site. Follow these steps in
              order, and you will avoid the most common mistakes. At the end,
              there is also a short section for anyone who wants to learn web
              development as a skill or career.
            </p>

            <h3 className={h3Class}>Step 1: Decide What Your Website Must Do</h3>

            <p>
              Before thinking about colors or technology, answer one question:
              what should this website achieve for my business?
            </p>

            <p>Common goals include:</p>

            <ul className={ulClass}>
              <li>Getting more phone calls and WhatsApp enquiries</li>
              <li>Selling products online</li>
              <li>Attracting international buyers</li>
              <li>Booking appointments</li>
              <li>Showing your portfolio and building trust</li>
              <li>Sharing information with students, parents or members</li>
            </ul>

            <p>
              Choose one main goal and up to two supporting goals. Every later
              decision, from design to budget, becomes easier when the goal is
              clear. A site that tries to do everything usually does nothing
              well.
            </p>

            <h3 className={h3Class}>Step 2: Know Your Visitors</h3>

            <p>
              Think about who will visit your site and what they want.
            </p>

            <ul className={ulClass}>
              <li>A patient wants timings, doctors and a way to book.</li>
              <li>
                An export buyer wants product details, certifications and a
                quote form.
              </li>
              <li>
                A homeowner wants to see completed projects and contact details.
              </li>
              <li>
                A student or parent wants admissions information and course
                details.
              </li>
            </ul>

            <p>
              Write down the top three questions your visitors ask. Your website
              should answer them clearly and quickly. This also guides the pages
              you need.
            </p>

            <h3 className={h3Class}>Step 3: Look at Other Websites</h3>

            <p>
              Spend an hour studying five websites, including competitors and
              sites from other industries that you admire. Note what you like
              and what annoys you: layout, speed, clarity, how easy it is to
              contact the company.
            </p>

            <p>
              Save the links and share them with your developer. Examples save
              countless hours of explanation.
            </p>

            <h3 className={h3Class}>Step 4: Plan Your Pages and Features</h3>

            <p>Now list the pages you need. Most business sites start with:</p>

            <ul className={ulClass}>
              <li>Home</li>
              <li>About</li>
              <li>Services or Products</li>
              <li>Portfolio or Gallery</li>
              <li>Testimonials</li>
              <li>Contact</li>
              <li>Blog or Resources, if you plan to publish content</li>
            </ul>

            <p>Then list features. Separate them into two groups.</p>

            <ul className={ulClass}>
              <li>
                <strong>Must-haves:</strong> contact form, click-to-call,
                WhatsApp button, mobile-friendly design.
              </li>
              <li>
                <strong>Nice-to-haves:</strong> online booking, payment gateway,
                customer login, live chat.
              </li>
            </ul>

            <p>
              Launching with the must-haves and adding the rest later is a smart
              way to start. You get online sooner and learn from real visitors.
            </p>

            <h3 className={h3Class}>Step 5: Gather Your Content</h3>

            <p>
              Content is the most common cause of delay. Begin collecting:
            </p>

            <ul className={ulClass}>
              <li>Your logo and brand colors</li>
              <li>A clear description of your business and services</li>
              <li>
                Good-quality photos of your work, team, premises or products
              </li>
              <li>Customer reviews and testimonials, with permission</li>
              <li>Contact details, address and timings</li>
            </ul>

            <p>
              If you do not have professional photos, plan to get them. Real
              images of your own work build far more trust than generic stock
              pictures.
            </p>

            <h3 className={h3Class}>Step 6: Secure Your Domain Name</h3>

            <p>
              Your domain is your web address. Choose one that is short, easy to
              spell and clearly linked to your business name. Avoid hyphens and
              confusing spellings where possible.
            </p>

            <p>
              Make sure the domain is registered in your own name or your
              company&apos;s name, and keep the login details safe. You should
              always own it, even when a developer registers it on your behalf.
            </p>

            <h3 className={h3Class}>Step 7: Set a Realistic Budget</h3>

            <p>
              Website costs depend on the type of site, the number of pages, the
              features and the support you need. Decide your comfortable range
              and also plan for yearly costs such as hosting, domain renewal and
              maintenance.
            </p>

            <p>
              Remember, the cheapest option is not always the best value. A site
              that loads slowly, looks unprofessional or lacks support can cost
              you more in lost customers than you saved. Share your budget range
              openly with the company you choose. A good partner will suggest
              what is realistic and help you prioritize.
            </p>

            <h3 className={h3Class}>
              Step 8: Choose the Right Web Development Partner
            </h3>

            <p>
              This is the most important decision. Compare companies on:
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Live work.</strong> Open their projects on your phone
                and test them.
              </li>
              <li>
                <strong>Relevant experience.</strong> Have they built something
                similar?
              </li>
              <li>
                <strong>Process.</strong> Can they explain each step clearly?
              </li>
              <li>
                <strong>Team.</strong> Will designers, developers and testers be
                involved?
              </li>
              <li>
                <strong>Ownership.</strong> Will you own your files, domain and
                content?
              </li>
              <li>
                <strong>Support.</strong> What happens after launch?
              </li>
              <li>
                <strong>Communication.</strong> Is there a clear contact and
                regular updates?
              </li>
            </ul>

            <p>
              Avoid anyone who promises guaranteed Google rankings or insists on
              full payment upfront with no milestones.
            </p>

            <h3 className={h3Class}>Step 9: Agree on the Scope in Writing</h3>

            <p>
              Before work starts, get a written document that lists the pages,
              features, deliverables, timeline, payment milestones, number of
              design revisions and support terms. This protects both sides and
              prevents misunderstandings later.
            </p>

            <h3 className={h3Class}>
              Step 10: Review Design Before Development
            </h3>

            <p>
              A good process shows you the design first. Review layouts for the
              main pages, give clear feedback in one consolidated list and
              approve before coding begins. Changes are easier and cheaper at
              this stage than after development.
            </p>

            <h3 className={h3Class}>Step 11: Test Before You Launch</h3>

            <p>Before going live, check:</p>

            <ul className={ulClass}>
              <li>The site on different phones, tablets and computers</li>
              <li>Every link, button and form</li>
              <li>Loading speed</li>
              <li>Contact details and spelling</li>
              <li>Security, including HTTPS</li>
              <li>That enquiry emails and WhatsApp links reach you</li>
            </ul>

            <p>
              Ask a friend or colleague to try it too. Fresh eyes spot problems
              you will miss.
            </p>

            <h3 className={h3Class}>Step 12: Launch, Then Keep Improving</h3>

            <p>
              Launch day is a beginning, not an end. In the first 90 days:
            </p>

            <ul className={ulClass}>
              <li>
                <strong>Week 1:</strong> monitor enquiries and fix any small
                issues.
              </li>
              <li>
                <strong>Month 1:</strong> set up Google Business Profile and
                share the site on your social channels, WhatsApp and printed
                materials.
              </li>
              <li>
                <strong>Month 2:</strong> review which pages visitors use most
                and improve them.
              </li>
              <li>
                <strong>Month 3:</strong> add content, such as case studies or
                helpful articles, and consider search optimization or
                advertising to bring in more visitors.
              </li>
            </ul>

            <p>
              Websites that are updated regularly perform better than sites that
              are launched and forgotten.
            </p>

            <h3 className={h3Class}>Common Mistakes to Avoid When Starting</h3>

            <ul className={ulClass}>
              <li>Starting without a clear goal</li>
              <li>
                Waiting for the &quot;perfect&quot; site instead of launching a
                solid first version
              </li>
              <li>Delaying content until after development begins</li>
              <li>Choosing only on price</li>
              <li>Having too many decision-makers</li>
              <li>Skipping mobile testing</li>
              <li>Forgetting maintenance and security</li>
            </ul>

            <h3 className={h3Class}>
              If You Want to Learn Web Development Yourself
            </h3>

            <p>
              Some readers ask this question because they want to build a skill
              or career. A practical path looks like this.
            </p>

            <ol className={olClass}>
              <li>
                <strong>Learn the basics.</strong> Start with how web pages are
                structured and styled, then move to interactive behavior.
              </li>
              <li>
                <strong>Build small projects.</strong> A personal page, a simple
                business site and a small store teach more than theory.
              </li>
              <li>
                <strong>Learn a modern approach.</strong> Understand responsive
                design, working with data and basic security.
              </li>
              <li>
                <strong>Build a portfolio.</strong> Real projects, even small
                ones, are what employers look at.
              </li>
              <li>
                <strong>Gain experience.</strong> Internships and junior roles
                with a working team accelerate learning.
              </li>
            </ol>

            <p>
              If you are interested in a career in this field, you can look at
              the current openings on the{" "}
              <Link href="/careers" className={linkClass}>
                Careers page
              </Link>{" "}
              of our website.
            </p>

            <h3 className={h3Class}>How Zentrix Infotech Helps You Start</h3>

            <p>
              We guide business owners through every step above. Our team
              handles planning, design, development, testing, launch and
              support, and also offers UI/UX design, mobile apps, software
              development, cloud solutions and digital marketing.
            </p>

            <p>
              Zentrix Infotech has a 4.7 out of 5 rating, with more than 250
              projects completed for over 270 clients. Our portfolio includes
              The Buyzaar Mart, PS Decor, Vasterior, Alluring Glimpses, Kamla
              Devi Group of Institutions and HerbsFox. Vasterior described its
              website as modern and professional, and Jigyasa Hospital found its
              site clean and easy for booking appointments.
            </p>

            <h3 className={h3Class}>Start Your Project Today</h3>

            <p>
              Tell us your goal, and we will help you turn it into a clear plan,
              a written scope and a realistic timeline.
            </p>

            <p>
              <strong>Visit:</strong> 12/11, Buddhi Vihar Phase 2, Moradabad,
              Uttar Pradesh 244001
              <br />
              <strong>Call:</strong>{" "}
              <a href="tel:+917248800839" className={linkClass}>
                +91 72488 00839
              </a>
              <br />
              <strong>WhatsApp:</strong>{" "}
              <a
                href="https://wa.me/916397036898"
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 63970 36898
              </a>
              <br />
              <strong>Email:</strong>{" "}
              <a href="mailto:info@zentrixinfotech.com" className={linkClass}>
                info@zentrixinfotech.com
              </a>
            </p>

            <h3 className={h3Class}>Frequently Asked Questions</h3>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className={faqQ}>1. How do I start a web development project?</h4>
                <p>
                  Define your goal, list pages and features, gather content, set
                  a budget and choose a reliable development partner.
                </p>
              </div>

              <div>
                <h4 className={faqQ}>
                  2. What do I need before contacting a developer?
                </h4>
                <p>
                  A clear goal, a list of pages, your logo, basic content and an
                  approximate budget range.
                </p>
              </div>

              <div>
                <h4 className={faqQ}>
                  3. How long does it take to build a website?
                </h4>
                <p>
                  Simple sites often take a few weeks. Stores and custom
                  applications take longer. Ask for a milestone timeline.
                </p>
              </div>

              <div>
                <h4 className={faqQ}>4. Should I buy the domain myself?</h4>
                <p>
                  Yes, or make sure it is registered in your name. You should
                  always own your domain.
                </p>
              </div>

              <div>
                <h4 className={faqQ}>
                  5. Can I start with a small website and grow later?
                </h4>
                <p>
                  Yes. Launching with must-have pages and features first is a
                  smart, budget-friendly approach.
                </p>
              </div>

              <div>
                <h4 className={faqQ}>6. Do I need to prepare content?</h4>
                <p>
                  Yes. Ready text, photos and logos speed up the project. We can
                  also help you prepare them.
                </p>
              </div>

              <div>
                <h4 className={faqQ}>7. How can I start learning web development?</h4>
                <p>
                  Learn page structure and styling, build small projects, create
                  a portfolio and seek internships or junior roles.
                </p>
              </div>

              <div>
                <h4 className={faqQ}>
                  8. Does Zentrix Infotech support businesses after launch?
                </h4>
                <p>
                  Yes. We offer maintenance, updates, backups and security
                  checks.
                </p>
              </div>
            </div>

            <CityInternalLinks
              city="moradabad"
              currentSlug="/moradabad/how-to-start-web-development-in-moradabad"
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