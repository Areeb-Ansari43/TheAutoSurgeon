import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Clock3,
  Scale,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { guides, guideCategories, type Guide } from "@shared/guides";
import {
  services as catalogServices,
  business,
  servicePriceText,
} from "@shared/catalog";
import { WorkshopGallery, PageIntro, GuideCard, FAQs } from "@/components/Site";
import { SocialLinks } from "@/components/Social";

type InformationProps = {
  page: string;
};

const address = business.address;

function BookingBanner({
  title = "Need to discuss your vehicle?",
}: {
  title?: string;
}) {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="cta-banner" data-reveal="scale">
          <div>
            <p className="eyebrow">Talk to the workshop</p>
            <h2 className="section-heading">{title}</h2>
            <p>
              Send a booking request with your vehicle details and the work you
              need. A request is not a confirmed appointment; the workshop will
              confirm availability with you.
            </p>
          </div>
          <div>
            <Link href="/book" className="btn btn-primary">
              Request a booking
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About The Auto Surgeon"
        title="Quality car care, based in Hayes."
        description="The Auto Surgeon is a Hayes workshop delivering careful, high-quality car care, repairs and vehicle advice for drivers who want a clear answer and a proper fix."
      />

      <section className="section">
        <div className="container split-section">
          <div className="content-copy">
            <p className="eyebrow">How we approach a job</p>
            <h2 className="section-heading">
              A year of doing car care properly
            </h2>
            <p>
              Based in Hayes, we have spent the last year building The Auto
              Surgeon around one simple promise: do the best quality work we
              can, explain what the vehicle needs and never make a driver feel
              rushed into work they do not understand.
            </p>
            <p>
              Whether it is tyre wear, braking, a warning light, steering that
              no longer feels right or an emergency repair, we start with the
              vehicle in front of us. We inspect the relevant system, explain
              the finding and work towards getting you safely back on the road
              as quickly as possible.
            </p>
            <p>
              We work across everyday cars and specialist models, including
              Tesla, Mercedes-Benz and Toyota. Our team is comfortable with
              Tesla wheel alignment and tyre-related checks, Mercedes and Toyota
              diagnostic symptoms, and the careful inspection needed before
              deciding whether a vehicle needs parts, adjustment or further
              specialist support.
            </p>
            <p>
              We are especially focused on Mercedes tappets, rockers and
              engines. If your Mercedes has a ticking noise, uneven running,
              loss of power or an engine warning, we can inspect the symptoms,
              check the relevant systems and explain the repair options before
              work begins.
            </p>
            <Link href="/workshop" className="text-link">
              Explore workshop services
            </Link>
          </div>
          <img
            className="wide-photo"
            src="/assets/photos/hero-orange-caliper.webp"
            alt="Close-up of an orange brake caliper and wheel"
          />
        </div>
      </section>
      <section className="section section-alt workshop-gallery-section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">INSIDE THE WORKSHOP</p>
              <h2 className="section-heading">Work you can see.</h2>
            </div>
            <p className="muted">
              From Mercedes engine-bay work to lift-based repairs, our photos
              show the practical care behind the service.
            </p>
          </div>
          <WorkshopGallery />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we can help with</p>
              <h2 className="section-heading">
                Focused, useful workshop services
              </h2>
            </div>
            <p className="muted">
              Advice and inspection are part of choosing the right next step.
            </p>
          </div>
          <div className="feature-grid">
            <article className="info-card">
              <div className="icon-box">01</div>
              <h3>Tyres & punctures</h3>
              <p>
                Checks, tyre fitting and puncture-related enquiries when a tyre
                has lost pressure or sustained damage.
              </p>
            </article>
            <article className="info-card">
              <div className="icon-box">02</div>
              <h3>Wheel alignment</h3>
              <p>
                Measured alignment work when tyre wear, a kerb impact or
                steering behaviour suggests the geometry needs checking.
              </p>
            </article>
            <article className="info-card">
              <div className="icon-box">03</div>
              <h3>Brakes, oil & diagnostics</h3>
              <p>
                Routine brake and engine-oil work alongside diagnostic checks
                for warning lights and driveability concerns.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-section">
          <img
            className="wide-photo"
            src="/assets/photos/diagnostics-tablet.webp"
            alt="Vehicle diagnostic equipment in use"
          />
          <div className="content-copy">
            <p className="eyebrow">A local workshop</p>
            <h2 className="section-heading">Visit us in Hayes</h2>
            <p>{address}</p>
            <p>
              Monday–Saturday, 9:00–18:00. Sunday visits are by appointment;
              please contact the workshop to discuss Sunday availability rather
              than making an online booking request.
            </p>
            <p>
              Call <a href="tel:07767909397">07767 909397</a> or email{" "}
              <a href="mailto:admin@theautosurgeon.co.uk">
                admin@theautosurgeon.co.uk
              </a>{" "}
              with the vehicle registration, the issue you have noticed and a
              convenient time to talk.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">WHY LOCAL DRIVERS TRUST US</p>
              <h2 className="section-heading">Clear work. Useful answers.</h2>
            </div>
            <p className="muted">
              A proper repair conversation starts before the tools come out.
            </p>
          </div>
          <div className="feature-grid expertise-grid">
            <article className="info-card">
              <div className="icon-box">01</div>
              <h3>We diagnose before replacing</h3>
              <p>
                Warning lights and symptoms are clues, not automatic parts
                lists. We record what the car is doing, inspect the relevant
                system and explain what the next check is for.
              </p>
            </article>
            <article className="info-card">
              <div className="icon-box">02</div>
              <h3>EV and premium-car aware</h3>
              <p>
                We understand that Tesla, Mercedes and Toyota vehicles can have
                different tyre, sensor, service and warning-light requirements.
                Vehicle-specific information is checked before work is agreed.
              </p>
            </article>
            <article className="info-card">
              <div className="icon-box">03</div>
              <h3>Work you can understand</h3>
              <p>
                We explain what was found, what is urgent and what can wait. If
                a job is outside the safe scope of a routine inspection, we say
                so rather than guessing.
              </p>
            </article>
          </div>
        </div>
      </section>

      <BookingBanner title="Tell us what your vehicle is doing" />
    </>
  );
}

const services = [
  {
    number: "01",
    title: "Tyre fitting & puncture repairs",
    text: "For worn, damaged or deflating tyres. A repair can only be confirmed after the tyre has been inspected; some damage requires replacement.",
    price: "Puncture repair: £10",
  },
  {
    number: "02",
    title: "Wheel alignment",
    text: "A measured check and adjustment for steering concerns, tyre-wear patterns or after an impact. Tesla alignment is offered as a separate service.",
    price: "Wheel alignment: £50",
  },
  {
    number: "03",
    title: "Brakes",
    text: "Brake pad and disc-and-pad labour for the relevant axle, after the vehicle's braking components have been assessed.",
    price: "Pads: £30 · Discs & pads per axle: £50",
  },
  {
    number: "04",
    title: "Engine oil",
    text: "Engine-oil work for routine maintenance enquiries. Confirm the vehicle, oil requirement and scope with the workshop before work is booked.",
    price: "Oil change: £30 · Full oil service: £50",
  },
  {
    number: "05",
    title: "Vehicle diagnostics",
    text: "A practical starting point for warning lights, running concerns and stored fault information. Findings guide the next check rather than automatically identifying a part to replace.",
    price: "Ask for an assessment",
  },
  {
    number: "06",
    title: "Tesla wheel alignment",
    text: "Wheel-alignment work for Tesla vehicles. This is alignment work only, not Tesla battery servicing or repair.",
    price: "Tesla alignment: £60",
  },
];

function WorkshopPage() {
  return (
    <>
      <PageIntro
        eyebrow="Workshop services"
        title="The checks behind the fix"
        description="From tyres and brakes to diagnostics and Tesla wheel alignment, each service starts with the vehicle symptoms and the work that is actually needed."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we offer</p>
              <h2 className="section-heading">Six workshop services</h2>
            </div>
            <p className="muted">
              Listed prices are labour only unless the price specifically says
              otherwise.
            </p>
          </div>
          <div className="feature-grid">
            {services.map(service => (
              <article className="info-card" key={service.title}>
                <div className="icon-box">{service.number}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <p className="badge">{service.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split-section">
          <div className="content-copy">
            <p className="eyebrow">Pricing notes</p>
            <h2 className="section-heading">Make the scope clear first</h2>
            <p>
              Labour prices shown above do not include parts, fluids, tyres or
              any additional work unless stated. The TPMS service is £60
              including the part. If inspection identifies further work, ask the
              workshop to explain the finding and cost before deciding how to
              proceed.
            </p>
            <p>
              Tyre requirements and oil specifications vary by vehicle. Share
              the registration and the concern you have noticed so the workshop
              can discuss the right service and any parts required.
            </p>
          </div>
          <img
            className="wide-photo"
            src="/assets/photos/engine-oil-pour-wide.webp"
            alt="Engine oil being poured during routine maintenance"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Before you visit</p>
              <h2 className="section-heading">A simple, useful handover</h2>
            </div>
          </div>
          <div className="process-grid">
            <article className="process-card">
              <span className="step-number">1</span>
              <h3>Describe the change</h3>
              <p>
                Include warning lights, noises, pulling, vibration, pressure
                loss or when the problem occurs.
              </p>
            </article>
            <article className="process-card">
              <span className="step-number">2</span>
              <h3>Share the vehicle details</h3>
              <p>
                The registration and make/model help start the conversation
                about the correct service.
              </p>
            </article>
            <article className="process-card">
              <span className="step-number">3</span>
              <h3>Agree the next step</h3>
              <p>
                A booking request becomes an appointment only once availability
                has been confirmed with you.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split-section">
          <img
            className="wide-photo"
            src="/assets/photos/tesla-wheel.webp"
            alt="Tesla wheel prepared for alignment work"
          />
          <div className="content-copy">
            <p className="eyebrow">Tesla vehicles</p>
            <h2 className="section-heading">
              Alignment, not battery servicing
            </h2>
            <p>
              Tesla wheel alignment is available at £60 labour. This service
              concerns the wheels, steering geometry and tyre-wear-related
              alignment checks; it does not cover Tesla battery servicing,
              high-voltage repair or battery diagnosis.
            </p>
            <p>
              If you are unsure whether alignment is relevant, describe the tyre
              wear or steering concern in your request and ask what should be
              checked first.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container content-copy">
          <p className="eyebrow">MOT enquiries</p>
          <h2 className="section-heading">Ask us about your MOT needs</h2>
          <p>
            MOT-related enquiries are welcome. Please contact the business to
            discuss what you need; this page does not represent an online MOT
            booking or state that the workshop is an authorised MOT test centre.
          </p>
        </div>
      </section>

      <BookingBanner title="Request the service your vehicle needs" />
    </>
  );
}

const reviews = [
  {
    name: "Sandeep K",
    vehicle: "BMW 3 Series",
    subject: "Wheel alignment after a kerb hit",
    text: "Booked alignment after a kerb hit. Diagnosed, aligned and out the door in under an hour. Steering is back to dead-centre.",
  },
  {
    name: "Aisha M",
    vehicle: "Volkswagen Polo",
    subject: "Honest pricing",
    text: "Honest pricing — quoted £50 for front discs and pads and that’s what I paid. No surprises.",
  },
  {
    name: "Daniel R",
    vehicle: "Tesla Model 3",
    subject: "Tesla specifications",
    text: "One of the few places near Hayes that knows Tesla alignment specs. Properly done.",
  },
];

function ReviewsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Customer feedback"
        title="Trusted in Hayes."
        description="Real vehicle concerns. Straightforward workshop conversations. Customer stories shared on our original website."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2 className="section-heading">What customers highlighted</h2>
            </div>
            <p className="muted">
              These are existing website testimonials and have not been
              independently verified.
            </p>
          </div>
          <div className="review-grid">
            {reviews.map(review => (
              <article className="review-card" key={review.name}>
                <p className="stars" aria-label="Customer testimonial">
                  Customer testimonial
                </p>
                <blockquote>“{review.text}”</blockquote>
                <div className="review-author">
                  <strong>{review.name}</strong>
                  <p>{review.vehicle}</p>
                  <p className="muted">{review.subject}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split-section">
          <img
            className="wide-photo"
            src="/assets/photos/wheel-alignment.webp"
            alt="Wheel alignment equipment at work"
          />
          <div className="content-copy">
            <p className="eyebrow">Every vehicle is different</p>
            <h2 className="section-heading">
              Useful feedback starts with a clear problem
            </h2>
            <p>
              A kerb impact, a warning light or a pricing question each call for
              a different conversation. When you contact the workshop, share the
              vehicle model and the specific change you have noticed so the next
              step can be discussed clearly.
            </p>
            <Link href="/faq" className="text-link">
              Read common workshop questions
            </Link>
          </div>
        </div>
      </section>

      <BookingBanner title="Have a vehicle concern to discuss?" />
    </>
  );
}

const faqs = [
  {
    question: "Does sending a booking request confirm my appointment?",
    answer:
      "No. A booking request gives the workshop the details needed to check availability. Your appointment is only confirmed when the workshop confirms it with you.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "The workshop is open Monday to Saturday, 9:00–18:00. Sunday is by appointment only. Do not make an online booking request for Sunday; contact the workshop first to discuss availability.",
  },
  {
    question: "Are the displayed prices inclusive of parts?",
    answer:
      "No, listed prices are labour only unless specifically stated otherwise. The TPMS service is £60 including the part. Tyres, fluids, vehicle-specific parts and additional work are not included in the labour prices shown.",
  },
  {
    question: "Can you help with a puncture or a tyre losing pressure?",
    answer:
      "Yes, contact the workshop for a tyre or puncture inspection. Whether a tyre can be repaired depends on the location and nature of the damage and the condition of the tyre. A bulge, exposed cords or serious damage needs professional assessment.",
  },
  {
    question: "Do you work on Tesla vehicles?",
    answer:
      "Tesla wheel alignment is offered at £60 labour. This is wheel-alignment work, not Tesla battery servicing, battery diagnosis or high-voltage repair.",
  },
  {
    question: "My dashboard light has come on. Should I keep driving?",
    answer:
      "Check the vehicle handbook for the specific symbol. If the warning is red, flashing, linked with overheating, low oil pressure, abnormal braking, smoke or a burning smell, stop safely and follow the handbook advice. For other warnings, contact the workshop to discuss diagnostics as soon as practical.",
  },
  {
    question: "Do you carry out MOTs?",
    answer:
      "MOT enquiries are welcome. Contact the business to discuss what you need. This website does not make an online MOT booking or state that the workshop is an authorised MOT test centre.",
  },
  {
    question: "What should I include when I contact the workshop?",
    answer:
      "Include your vehicle registration, make and model, the service you are interested in, when the problem began and any symptoms or dashboard messages you have noticed. Photos of obvious tyre damage can also be useful, but do not drive a vehicle you believe is unsafe simply to take a photo.",
  },
];

function FaqPage() {
  return (
    <>
      <PageIntro
        eyebrow="Frequently asked questions"
        title="Answers before you request a booking"
        description="Practical guidance on availability, prices, tyres, diagnostics, Tesla alignment and MOT-related enquiries."
      />
      <section className="section">
        <div className="container">
          <div className="faq-list">
            {faqs.map(faq => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container content-copy">
          <p className="eyebrow">Still unsure?</p>
          <h2 className="section-heading">Ask about your specific vehicle</h2>
          <p>
            General guidance is not a substitute for inspecting your vehicle.
            Call <a href="tel:07767909397">07767 909397</a> or email{" "}
            <a href="mailto:admin@theautosurgeon.co.uk">
              admin@theautosurgeon.co.uk
            </a>{" "}
            with the vehicle details and symptoms.
          </p>
        </div>
      </section>
    </>
  );
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const sectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function GuidesPage() {
  const [category, setCategory] = useState<string>("All");
  const [featured, ...rest] = guides;
  const visible =
    category === "All" ? rest : guides.filter(guide => guide.category === category);

  return (
    <>
      <PageIntro
        eyebrow="Car care guides"
        title="Car care guides for Hayes drivers."
        description="Free, plain-English advice from our workshop on tyre safety, dashboard warning lights, wheel alignment, pothole damage and model-specific care for Tesla, Toyota and Mercedes."
        image="/assets/photos/diagnostics-tablet.webp"
      >
        <div className="intro-stats" data-reveal="up">
          <span>
            <BookOpen size={16} /> {guides.length} in-depth guides
          </span>
          <span>
            <CalendarCheck size={16} /> Reviewed {formatDate(guides[0].updated)}
          </span>
          <span>
            <Wrench size={16} /> Written by working mechanics
          </span>
        </div>
        <div className="intro-social" data-reveal="up">
          <span>Video tips on</span>
          <SocialLinks />
        </div>
      </PageIntro>

      <section className="section guides-hub">
        <div className="container">
          {category === "All" && (
            <Link
              href={`/guides/${featured.slug}`}
              className="guide-featured"
              data-reveal="up"
            >
              <div className="guide-featured-photo">
                <img src={featured.image} alt={featured.title} />
              </div>
              <div className="guide-featured-body">
                <p className="eyebrow">Start here · {featured.category}</p>
                <h2>{featured.title}</h2>
                <p>{featured.summary}</p>
                <div className="guide-meta">
                  <span>
                    <Clock3 size={14} /> {featured.readTime}
                  </span>
                  <span>Updated {formatDate(featured.updated)}</span>
                </div>
                <span className="btn btn-primary">
                  Read the guide <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          )}

          <div className="guide-filter" role="group" aria-label="Filter guides by topic">
            {["All", ...guideCategories].map(item => (
              <button
                key={item}
                type="button"
                className={item === category ? "chip is-active" : "chip"}
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <h2 className="visually-hidden">
            {category === "All" ? "All car care guides" : `${category} guides`}
          </h2>
          <div className="guide-grid" key={category}>
            {visible.map(guide => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
          <p className="guide-disclaimer">
            Guides are general advice to help you describe a problem. They are
            not a substitute for an inspection — if a vehicle feels unsafe, stop
            driving it and call {business.phone}.
          </p>
        </div>
      </section>
      <BookingBanner title="Want a workshop check rather than general advice?" />
    </>
  );
}

function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Privacy"
        title="How website request information is used"
        description="A plain-language explanation of the contact, vehicle and account information provided through this website."
      />
      <section className="section">
        <div className="container article-content">
          <section className="article-section">
            <h2>Information you provide</h2>
            <p>
              When you contact The Auto Surgeon or submit a booking request, the
              information you provide may include your name, phone number, email
              address, vehicle registration, make and model, the service
              requested and a description of the issue. Signing in through Manus
              creates a customer account. Your profile stores your contact and
              vehicle details, and requests submitted while signed in are linked
              to that account.
            </p>
          </section>
          <section className="article-section">
            <h2>Why it is used</h2>
            <p>
              This information is used to respond to your enquiry, discuss the
              vehicle concern, consider a booking request, manage any account
              features available to you and communicate about a request you have
              made. Sending a request does not create a confirmed appointment.
            </p>
          </section>
          <section className="article-section">
            <h2>Keeping your request clear</h2>
            <p>
              Please provide only the information needed to discuss the vehicle
              and request. Do not include payment-card information in a
              free-text enquiry. The website does not send automatic email
              notifications simply because a request is submitted.
            </p>
          </section>
          <section className="article-section">
            <h2>Cookies, local storage and maps</h2>
            <p>
              Secure session cookies keep you signed in, and a short-lived
              security cookie protects the sign-in process. Browser storage
              supports account and sign-in state. The site uses hosting-provided
              usage analytics. The contact page loads a Google map only when you
              choose to load it; opening Google Maps or using Manus sign-in is
              subject to those services’ own privacy notices.
            </p>
          </section>
          <section className="article-section">
            <h2>Your information requests</h2>
            <p>
              To ask about access to, correction of or deletion of information
              you have provided, contact the business at{" "}
              <a href="mailto:admin@theautosurgeon.co.uk">
                admin@theautosurgeon.co.uk
              </a>{" "}
              or call <a href="tel:07767909397">07767 909397</a>. Include enough
              detail for the business to locate the relevant enquiry or account.
            </p>
          </section>
          <section className="article-section">
            <h2>Questions about this page</h2>
            <p>
              For privacy questions or to discuss how your information relates
              to a specific workshop request, contact the business directly. You
              can ask the workshop about its current information-handling
              practices.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

function InformationNotFound() {
  return (
    <>
      <PageIntro
        eyebrow="Information"
        title="Page not found"
        description="The information page you requested is not available."
      />
      <section className="section">
        <div className="container content-copy">
          <p>
            Use the links below to return to the workshop information, practical
            guides or frequently asked questions.
          </p>
          <p>
            <Link href="/workshop" className="btn btn-primary">
              Workshop services
            </Link>
            <Link href="/guides" className="btn btn-ghost">
              Vehicle care guides
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}

export function GuideDetail({ slug }: { slug: string }) {
  const guide = guides.find(item => item.slug === slug);

  if (!guide) {
    return <InformationNotFound />;
  }

  // Same category first, then the rest, so related links stay relevant.
  const relatedGuides = [
    ...guides.filter(item => item.slug !== guide.slug && item.category === guide.category),
    ...guides.filter(item => item.slug !== guide.slug && item.category !== guide.category),
  ];

  return <GuideArticle guide={guide} relatedGuides={relatedGuides} />;
}

function GuideArticle({
  guide,
  relatedGuides,
}: {
  guide: Guide;
  relatedGuides: Guide[];
}) {
  const relatedService = catalogServices.find(
    service =>
      service.name.toLowerCase() === guide.relatedService.toLowerCase() ||
      service.bookingName.toLowerCase() === guide.relatedService.toLowerCase()
  );
  const relatedServiceHref = relatedService
    ? `/services/${relatedService.slug}`
    : "/services";
  const quoteHref = relatedService
    ? `/quote?service=${encodeURIComponent(relatedService.bookingName)}`
    : "/quote";

  const toc = [
    ...guide.sections.map(section => ({
      id: sectionId(section.title),
      label: section.title.replace(/^\d+\.\s*/, ""),
    })),
    ...(guide.steps?.length ? [{ id: "step-by-step", label: "Step-by-step checks" }] : []),
    ...(guide.troubleshooting?.length
      ? [{ id: "troubleshooting", label: "Common problems & fixes" }]
      : []),
    ...(guide.safetyAndUkLaw ? [{ id: "uk-law", label: "Safety & UK law" }] : []),
    ...(guide.faqs.length ? [{ id: "faqs", label: "Frequently asked questions" }] : []),
    { id: "next-steps", label: "Next steps" },
  ];

  return (
    <>
      <div className="read-progress" data-page-progress aria-hidden="true">
        <span />
      </div>
      <header className="guide-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/guides">Car care guides</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{guide.category}</span>
          </nav>
          <p className="eyebrow" data-reveal="fade">
            <span className="orange-line" />
            {guide.category}
          </p>
          <h1 className="guide-title" data-reveal="up">
            {guide.title}
          </h1>
          <p className="guide-lead" data-reveal="up">
            {guide.summary}
          </p>
          <div className="guide-byline" data-reveal="up">
            <img src="/assets/brand/favicon.png" alt="" width={40} height={40} />
            <div>
              <strong>The Auto Surgeon workshop team</strong>
              <span>
                Updated{" "}
                <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>{" "}
                · {guide.readTime}
              </span>
            </div>
          </div>
        </div>
        <div className="container">
          <figure className="guide-cover" data-scroll>
            <img
              src={guide.image}
              alt={guide.title}
              fetchPriority="high"
            />
          </figure>
        </div>
      </header>

      <section className="guide-body-section">
        <div className="container article-layout">
          <aside className="guide-toc" data-spy=".guide-anchor" aria-label="On this page">
            <p className="toc-title">On this page</p>
            <ol>
              {toc.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ol>
            <div className="toc-card">
              <p className="eyebrow">Related service</p>
              <strong>{relatedService?.name || guide.relatedService}</strong>
              {relatedService && (
                <span className="toc-price">
                  {relatedService.priceLabel} {servicePriceText(relatedService)}
                </span>
              )}
              <Link href={relatedServiceHref} className="btn btn-primary">
                View service
              </Link>
              <a href={business.tel} className="btn btn-ghost">
                Call {business.phone}
              </a>
            </div>
          </aside>

          <article className="article-content guide-article">
            <div className="guide-intro-box">
              <p className="eyebrow">In short</p>
              <p>{guide.intro}</p>
            </div>

            {guide.sections.map(section => (
              <section
                className="article-section guide-anchor"
                id={sectionId(section.title)}
                key={section.title}
              >
                <h2>{section.title.replace(/^\d+\.\s*/, "")}</h2>
                <p>{section.text}</p>
                {section.subsections?.map(sub => (
                  <div className="guide-sub" key={sub.title}>
                    <h3>{sub.title}</h3>
                    <p>{sub.text}</p>
                  </div>
                ))}
              </section>
            ))}

            {guide.steps && guide.steps.length > 0 && (
              <section className="article-section guide-anchor" id="step-by-step">
                <h2>Step-by-step checks</h2>
                <ol className="guide-steps">
                  {guide.steps.map(step => (
                    <li key={step.stepNumber} id={`step-${step.stepNumber}`} data-reveal="up">
                      <span className="guide-step-num">{step.stepNumber}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {guide.troubleshooting && guide.troubleshooting.length > 0 && (
              <section className="article-section guide-anchor" id="troubleshooting">
                <h2>Common problems &amp; fixes</h2>
                <div className="trouble-list">
                  {guide.troubleshooting.map(item => (
                    <div className="trouble-card" key={item.problem} data-reveal="up">
                      <h3>{item.problem}</h3>
                      <dl>
                        <div>
                          <dt>Common mistake</dt>
                          <dd>{item.mistake}</dd>
                        </div>
                        <div>
                          <dt>The right fix</dt>
                          <dd>{item.fix}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {guide.safetyAndUkLaw && (
              <section className="article-section guide-anchor" id="uk-law">
                <h2>Safety &amp; UK law</h2>
                <div className="law-callout">
                  <Scale size={24} aria-hidden="true" />
                  <p>{guide.safetyAndUkLaw}</p>
                </div>
              </section>
            )}

            {guide.faqs.length > 0 && (
              <section className="article-section guide-anchor" id="faqs">
                <h2>Frequently asked questions</h2>
                <FAQs items={guide.faqs} />
              </section>
            )}

            <section className="article-section guide-anchor" id="next-steps">
              <h2>Next steps</h2>
              <p>{guide.conclusion}</p>
              <div className="guide-safety-note">
                <ShieldAlert size={20} aria-hidden="true" />
                <p>
                  If a warning light is red or flashing, the brakes feel wrong,
                  or a tyre is visibly damaged, stop safely and call us on{" "}
                  <a href={business.tel}>{business.phone}</a> rather than
                  driving on.
                </p>
              </div>
              <div className="guide-actions">
                <Link href={quoteHref} className="btn btn-primary">
                  Request a written quote <ArrowRight size={16} />
                </Link>
                <Link href="/book" className="btn btn-ghost">
                  Book an inspection
                </Link>
              </div>
              {guide.internalLinks.length > 0 && (
                <ul className="guide-links">
                  {guide.internalLinks.map(link => (
                    <li key={link.href}>
                      <Link href={link.href}>
                        {link.label} <ArrowRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <div className="guide-video">
                <div>
                  <strong>Prefer video?</strong>
                  <p>
                    We post short repair clips and car-care tips on TikTok
                    (@theautosurgeon) and Instagram (@theautosurgeon.uk).
                  </p>
                </div>
                <SocialLinks className="social-icons social-icons-light" />
              </div>
            </section>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" data-reveal="up">
            <div>
              <p className="eyebrow">
                <span className="orange-line" />
                Keep reading
              </p>
              <h2 className="section-heading">More car care guides</h2>
            </div>
            <Link href="/guides" className="text-link">
              All guides <ArrowRight size={17} />
            </Link>
          </div>
          <div className="guide-grid" data-stagger>
            {relatedGuides.slice(0, 3).map(item => (
              <GuideCard key={item.slug} guide={item} />
            ))}
          </div>
        </div>
      </section>
      <BookingBanner title="Need a vehicle-specific check?" />
    </>
  );
}

export default function Information({ page }: InformationProps) {
  switch (page) {
    case "about":
      return <AboutPage />;
    case "workshop":
      return <WorkshopPage />;
    case "reviews":
      return <ReviewsPage />;
    case "faq":
      return <FaqPage />;
    case "guides":
      return <GuidesPage />;
    case "privacy":
      return <PrivacyPage />;
    default:
      return <InformationNotFound />;
  }
}
