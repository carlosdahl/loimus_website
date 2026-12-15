import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const activities = [
  {
    id: "bastu",
    title: "Uppleva en varm stund i vår bastu.",
    image: "/images/sauna-detail.png",
    imageAlt: "En träbastu och bastutillbehör",
    copy: "Du kan komma med ditt gäng och ha privat bastu eller droppa in och dela bastun med möjliga nya kamrater.",
    action: "Boka bastu",
    href: "/boka-bastu",
    actionHref: "/boka-bastu",
    side: "right",
  },
  {
    id: "camping",
    title: "Friluft camping",
    image: "/images/camping.png",
    imageAlt: "Tält på en campingplats i skogen",
    copy: "Bo hos oss på ett sätt som passar just dig. Välj ett av våra campingområden. Oavsett om du vill ha naturkänsla eller lite mer komfort får du ett smidigt och familjevänligt boende med tillgång till restauranger och massor av aktiviteter direkt på området.",
    action: "Skicka intresseanmälan",
    href: "/camping",
    actionHref: "/intresseanmalan?service=Camping",
    side: "left",
  },
  {
    id: "upplevelser",
    title: "Upplev sällskap med dina kära runt en mysig brasa",
    image: "/images/campfire.png",
    imageAlt: "En sprakande brasa vid tält och campingstolar",
    copy: "Njut av bål och möjlighet att grilla i ett av våra campingområden. Efter en bra äventyrsdag kan du slå dig ner framför elden och koppla av.",
    action: "Skicka intresseanmälan",
    href: "/upplevelser",
    actionHref: "/intresseanmalan?service=Upplevelser",
    side: "right",
  },
  {
    id: "vandring",
    title: "Vandring",
    image: "/images/hiking.png",
    imageAlt: "Vandrare på en skogsstig",
    copy: "Ta dig till skogen och vandra i Holmön i Umeå. Upplevelseplatsen Kvarnfallet ligger i ett område med spännande Tivedsnatur och har en rik kulturhistoria. Det är en mysig och uppskattad picknickplats och en utgångspunkt för vandringsleder i olika längd och svårigheter.",
    action: "Boka vandring",
    href: "/upplevelser",
    actionHref: "/intresseanmalan?service=Vandring",
    side: "left",
  },
  {
    id: "grill",
    title: "Grillplats",
    image: "/images/grill.png",
    imageAlt: "Grillplats med eld och ved",
    copy: "För en trevlig fika- eller grillstund, ta gärna med en matkorg. Här finns flera sitt- och bänkplatser, tre iordningsställda grillplatser och vindskydd. Platsen är tillgänglighetsanpassad med gångvägar till dammen, grillplatserna och kolmileplatsen. Här finns även en torrdass.",
    action: "Boka grillplats",
    href: "/upplevelser",
    actionHref: "/intresseanmalan?service=Grillplats",
    side: "right",
  },
  {
    id: "pizza",
    title: "Lär dig att göra din egen pizza",
    image: "/images/pizza.png",
    imageAlt: "Pizza som gräddas i en vedeldad ugn",
    copy: "Lär dig göra din egen vedugnsbakade pizza. Du får guidning i hur du får till den bästa värmen, bästa degen och godaste pizzan.",
    action: "Boka baka pizza",
    href: "/upplevelser",
    actionHref: "/intresseanmalan?service=Pizza",
    side: "left",
  },
  {
    id: "yoga",
    title: "Avslappna och träna yoga hos oss",
    image: "/images/yoga.png",
    imageAlt: "En grupp som tränar yoga utomhus i solnedgången",
    copy: "Slappna av i kroppen och håll dig i mjuka rörelser med vår yogagrupp. Koppla av från stressig vardag och glöm telefonen med 40–60 minuter av yogaövning. Kom med dina kompisar och träffa nya.",
    action: "Boka yogapass",
    href: "/upplevelser",
    actionHref: "/intresseanmalan?service=Yoga",
    side: "right",
  },
  {
    id: "foretag",
    title: "För företaget",
    image: "/images/conference.png",
    imageAlt: "En grupp samlad till en presentation",
    copy: "Ta med ditt arbetslag på en härlig dag ut till Holmön. Kombinera arbete med återhämtning och gruppstärkande, roliga aktiviteter. Vi skräddarsyr dagen efter era behov och önskemål.",
    action: "Skicka intresseanmälan",
    href: "/boka-hela-loimus",
    actionHref: "/intresseanmalan?service=Foretaget",
    side: "left",
  },
  {
    id: "brollop",
    title: "Bröllop",
    image: "/images/wedding.png",
    imageAlt: "Brudpar på en lantlig gård",
    copy: "Skapa ett unikt minne för en speciell dag. Du har möjlighet att hyra hela lokalen och fira bröllopsdagen i en mysig miljö med natur och frihetskänsla.",
    action: "Skicka intresseanmälan",
    href: "/boka-hela-loimus",
    actionHref: "/intresseanmalan?service=Brollop",
    side: "right",
  },
];

const bookings = [
  {
    id: "per-sjonberg",
    name: "Per Sjönberg",
    email: "per@exempel.com",
    service: "Privat bastu",
    date: "Fredag 11 jan kl. 14-16",
    guests: "6 pers",
    price: "1 600 kr",
    status: "Betald",
    paid: true,
  },
  {
    id: "amis-lundgren",
    name: "Amis Lundgren",
    email: "amis@exempel.com",
    service: "Camping",
    date: "Söndag 27 feb. 2027",
    guests: "4 pers",
    price: "-",
    status: "Väntar för svar",
  },
  {
    id: "katarina-lindstrom",
    name: "Katarina Lindström",
    email: "kat@exempel.com",
    service: "Vandring",
    date: "Söndag 5 mars 2027",
    guests: "6 pers",
    price: "-",
    status: "Väntar för svar",
  },
  {
    id: "jonas-johansson",
    name: "Jonas Johansson",
    email: "jonas@exempel.com",
    service: "Boka hela Loimus",
    date: "28-30 maj 2027",
    guests: "15 pers",
    price: "-",
    status: "Väntar för svar",
  },
];

function Logo({ admin = false }) {
  return (
    <a className={`logo${admin ? " logo--admin" : ""}`} href={admin ? "/admin" : "/"}>
      <span className="logo__name">Loimus</span>
      <span className="logo__tagline">Kaffe•Bastu•Upplevelse</span>
    </a>
  );
}

function PublicHeader({ hero = false }) {
  return (
    <header className={`site-header${hero ? " site-header--hero" : ""}`}>
      <Logo />
      <nav className="site-nav" aria-label="Huvudmeny">
        <a href="/camping">Camping</a>
        <a href="/upplevelser">Upplevelse paket</a>
        <a href="/boka-hela-loimus">Boka hela Loimus</a>
        <a href="/eventkalender">Eventkalender</a>
      </nav>
    </header>
  );
}

function PublicFooter() {
  return (
    <footer className="site-footer">
      <div>
        <h2>Om oss</h2>
        <a href="/om-oss">Kontakt uppgifter</a>
      </div>
      <div>
        <h2>Hjälp</h2>
        <a href="/om-oss#faq">FAQ – Vanliga frågor</a>
        <a href="/om-oss#villkor">Avbokningsvillkor</a>
        <a href="/om-oss#nyhetsbrev">Nyhetsbrev</a>
      </div>
      <div>
        <h2>Hitta hit</h2>
        <a href="/om-oss#hitta-hit">Hur kommer man hit?</a>
        <a href="/utforska-garden">Utforska gården</a>
      </div>
      <div>
        <h2>Följ Loimus</h2>
        <a href="/om-oss#recensioner">Kundrecensioner</a>
        <a href="/om-oss#sociala-medier">Sociala medier</a>
      </div>
      <a className="admin-entry" href="/admin">
        Admin
      </a>
    </footer>
  );
}

function PublicLayout({ children }) {
  return (
    <main className="public-site">
      <PublicHeader />
      {children}
      <PublicFooter />
    </main>
  );
}

function ActivitySection({ activity }) {
  return (
    <section
      className={`activity-row activity-row--${activity.side}`}
      id={activity.id}
      aria-labelledby={`${activity.id}-title`}
    >
      <div className="activity-copy">
        <h2 id={`${activity.id}-title`}>{activity.title}</h2>
        <p>{activity.copy}</p>
        <a className="button button--outline" href={activity.href}>
          Visa mer <span aria-hidden="true">›</span>
        </a>
        <a className="button button--orange" href={activity.actionHref}>
          {activity.action}
        </a>
      </div>
      <img className="activity-image" src={activity.image} alt={activity.imageAlt} loading="lazy" />
    </section>
  );
}

function HomePage() {
  return (
    <main className="public-site">
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero__image" src="/images/sauna-hero.png" alt="" />
        <PublicHeader hero />
        <div className="hero__content">
          <h1 id="hero-title">Vedeldad bastu vid havet</h1>
          <p>Avsläpp dig från kyl väder och njuta av bastu ensam eller i gemensam sällskap.</p>
          <a className="button button--orange" href="/boka-bastu">
            Boka Bastu
          </a>
        </div>
      </section>
      <div className="activities">
        {activities.map((activity) => (
          <ActivitySection key={activity.id} activity={activity} />
        ))}
      </div>
      <PublicFooter />
    </main>
  );
}

function PageHero({ title, copy, image, imageAlt }) {
  return (
    <section className="public-page-hero">
      <div className="public-page-hero__copy">
        <p className="eyebrow">Loimus</p>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
      {image && <img src={image} alt={imageAlt || ""} />}
    </section>
  );
}

function FeatureRows({ items }) {
  return (
    <div className="feature-rows">
      {items.map((activity) => (
        <ActivitySection key={activity.id} activity={activity} />
      ))}
    </div>
  );
}

function CampingPage() {
  const campingActivities = activities.filter((activity) => activity.id === "camping" || activity.id === "upplevelser");
  return (
    <PublicLayout>
      <PageHero
        title="Camping"
        copy="Bo nära naturen och upplev Loimus från tältplatsen."
        image="/images/camping.png"
        imageAlt="Tält på en campingplats i skogen"
      />
      <section className="page-intro">
        <h2>Välj din plats</h2>
        <p>Friluftscamping med skog, eld och nära till aktiviteter på gården.</p>
      </section>
      <FeatureRows items={campingActivities} />
    </PublicLayout>
  );
}

function ExperiencesPage() {
  const experienceActivities = activities.filter((activity) =>
    ["vandring", "grill", "pizza", "yoga"].includes(activity.id),
  );
  return (
    <PublicLayout>
      <PageHero
        title="Upplevelser"
        copy="Hitta en aktivitet att göra tillsammans – ute i naturen eller runt bordet."
        image="/images/hiking.png"
        imageAlt="Vandrare på en skogsstig"
      />
      <FeatureRows items={experienceActivities} />
    </PublicLayout>
  );
}

function VenuePage() {
  const venueActivities = activities.filter((activity) => ["foretag", "brollop"].includes(activity.id));
  return (
    <PublicLayout>
      <PageHero
        title="Boka hela Loimus"
        copy="Samla kollegor, familj och vänner på en plats för en dag eller en hel helg."
        image="/images/conference.png"
        imageAlt="En grupp samlad till en presentation"
      />
      <FeatureRows items={venueActivities} />
    </PublicLayout>
  );
}

function EventsPage() {
  const events = ["Musik på stranden", "Bastu & bål", "Skördefestival café"];
  return (
    <PublicLayout>
      <section className="simple-page">
        <h1>Eventkalender</h1>
        <div className="event-list">
          {events.map((event) => (
            <a href={`/intresseanmalan?service=${encodeURIComponent(event)}`} key={event}>
              {event}
            </a>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}

function AboutPage() {
  return (
    <PublicLayout>
      <section className="simple-page about-page">
        <h1>Om oss</h1>
        <p>Loimus samlar bastu, kaffe och upplevelser i en naturnära miljö.</p>
        <h2 id="hitta-hit">Ta sig hit</h2>
        <p>Planera ditt besök och hitta gården via färjan och vägarna längs vattnet.</p>
        <a className="button button--orange" href="/utforska-garden">
          Utforska gården
        </a>
        <h2 id="faq">Vanliga frågor</h2>
        <p id="villkor">Kontakta oss om bokning, tillgänglighet eller avbokningsvillkor.</p>
        <a href="mailto:hej@loimus.se">hej@loimus.se</a>
        <h2 id="nyhetsbrev">Nyhetsbrev</h2>
        <form className="inline-signup" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="newsletter-email">E-post</label>
          <input id="newsletter-email" type="email" required />
          <button className="button button--orange" type="submit">Prenumerera</button>
        </form>
        <span id="recensioner" />
        <span id="sociala-medier" />
      </section>
    </PublicLayout>
  );
}

function FarmPage() {
  return (
    <PublicLayout>
      <section className="farm-map-page">
        <h1>Utforska gården</h1>
        <img src="/images/farm-map.png" alt="Illustrerad karta över Loimus gård och dess områden" />
      </section>
    </PublicLayout>
  );
}

const saunaOptions = [
  {
    id: "privat",
    title: "Privat bastu",
    image: "/images/sauna-private.png",
    duration: "2 timmar",
    details: "En egen bastu för ditt sällskap.",
    price: "160 kr per person",
  },
  {
    id: "gemensam",
    title: "Gemensam bastu",
    image: "/images/sauna-groups.png",
    duration: "2 timmar",
    details: "Bastu tillsammans med andra gäster.",
    price: "80 kr per person",
  },
  {
    id: "badtunna",
    title: "Badtunna",
    image: "/images/sauna-hot-tub.png",
    duration: "2 timmar",
    details: "Njut av värmen med utsikt över vattnet.",
    price: "250 kr per person",
  },
];

function SaunaPage() {
  return (
    <PublicLayout>
      <section className="sauna-page">
        <h1>Boka bastu</h1>
        <div className="sauna-options">
          {saunaOptions.map((option) => (
            <article className="sauna-option" key={option.id}>
              <img src={option.image} alt="" />
              <div>
                <h2>{option.title}</h2>
                <p>{option.duration} · {option.price}</p>
                <a className="button button--orange" href={`#booking-${option.id}`}>Boka</a>
              </div>
            </article>
          ))}
        </div>
        <div className="sauna-booking-list">
          {saunaOptions.map((option) => (
            <SaunaCalendarPanel key={option.id} option={option} />
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}

function SaunaCalendarPanel({ option }) {
  function submitBooking(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const booking = {
      service: option.title,
      date: formData.get("date"),
      time: formData.get("time"),
      guests: formData.get("guests"),
      price: option.price,
    };
    sessionStorage.setItem("loimus-booking", JSON.stringify(booking));
    window.location.href = "/bekrafta-bokning";
  }

  return (
    <section className="sauna-booking-panel" id={`booking-${option.id}`}>
      <img src={option.image} alt="" loading="lazy" />
      <div className="sauna-booking-panel__details">
        <h2>{option.title}</h2>
        <p>{option.details}</p>
        <p>{option.price} · {option.duration}</p>
        <p className="sauna-observation">Ta med handduk och badkläder. Avbokning kan göras fram till 24 timmar före bokningen.</p>
      </div>
      <form className="sauna-calendar" onSubmit={submitBooking}>
        <label>
          Datum
          <input name="date" type="date" required />
        </label>
        <label>
          Tid
          <select name="time" defaultValue="14:00">
            <option>10:00</option>
            <option>12:00</option>
            <option>14:00</option>
            <option>16:00</option>
            <option>18:00</option>
          </select>
        </label>
        <label>
          Antal personer
          <input name="guests" type="number" min="1" max="15" defaultValue="2" required />
        </label>
        <button className="button button--orange" type="submit">Boka</button>
      </form>
    </section>
  );
}

const emptyBooking = {
  service: "Privat bastu",
  date: "",
  time: "14:00",
  guests: "2",
  price: "160 kr per person",
};

function readBooking() {
  const saved = sessionStorage.getItem("loimus-booking");
  if (!saved) return emptyBooking;
  try {
    const booking = JSON.parse(saved);
    if (booking && typeof booking === "object") return { ...emptyBooking, ...booking };
  } catch (error) {
    console.error("Could not read the saved demo booking.", error);
  }
  return emptyBooking;
}

function BookingReviewPage() {
  const [booking] = useState(readBooking);
  const [payment, setPayment] = useState("Swish");
  const hasSelection = Boolean(booking.date);

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    sessionStorage.setItem("loimus-payment", payment);
    sessionStorage.setItem("loimus-customer", JSON.stringify({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    }));
    window.location.href = payment === "Swish" ? "/swish" : "/bokning-bekraftad";
  }

  return (
    <PublicLayout>
      <section className="checkout-page">
        <div className="checkout-progress" aria-label="Bokningssteg">
          <span className="is-current">1</span><i /><span>2</span><i /><span>3</span>
        </div>
        <h1>Granska din bokning</h1>
        {!hasSelection && <p className="checkout-notice">Välj datum och tid innan du fortsätter.</p>}
        <form className="checkout-form" onSubmit={submit}>
          <div className="checkout-summary">
            <h2>Ditt val</h2>
            <strong>{booking.service}</strong>
            <span>{booking.date || "Datum inte valt"} · {booking.time}</span>
            <span>{booking.guests} personer</span>
            <strong>Att betala: {booking.price}</strong>
          </div>
          <div className="checkout-customer">
            <h2>Dina uppgifter</h2>
            <label>Namn<input name="name" autoComplete="name" required /></label>
            <label>E-post<input name="email" type="email" autoComplete="email" required /></label>
            <label>Telefon<input name="phone" type="tel" autoComplete="tel" required /></label>
          </div>
          <fieldset className="payment-methods">
            <legend>Välj betalningsmetod</legend>
            {["Swish", "Kort", "Gåvokort"].map((method) => (
              <label key={method}>
                <input
                  type="radio"
                  name="payment-method"
                  value={method}
                  checked={payment === method}
                  onChange={() => setPayment(method)}
                />
                {method}
              </label>
            ))}
          </fieldset>
          <button className="button button--orange" type="submit" disabled={!hasSelection}>Betala</button>
          <a className="checkout-back" href="/boka-bastu">Tillbaka</a>
        </form>
      </section>
    </PublicLayout>
  );
}

function SwishPage() {
  return (
    <main className="swish-page">
      <div className="swish-phone">
        <p>Loimus</p>
        <div className="swish-logo" aria-label="Swish">↻</div>
        <h1>Betala med Swish</h1>
        <p>Öppna Swish och godkänn betalningen för att slutföra din bokning.</p>
        <a className="button button--orange" href="/bokning-bekraftad">Jag har betalat</a>
        <a href="/bekrafta-bokning">Tillbaka</a>
      </div>
    </main>
  );
}

function BookingSuccessPage() {
  return (
    <PublicLayout>
      <section className="success-page">
        <h1>Tack för din bokning</h1>
        <p>Vi har skickat bokningsbekräftelse till din mejl.</p>
        <a className="button button--orange" href="/">Tillbaka till hemsidan</a>
      </section>
    </PublicLayout>
  );
}

function InterestPage() {
  const service = new URLSearchParams(window.location.search).get("service") || "";
  const [submitted, setSubmitted] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <PublicLayout>
      <section className="interest-page">
        {submitted ? (
          <div className="interest-success">
            <h1>Tack för din intresseanmälan!</h1>
            <p>Vi återkommer till dig så snart vi kan.</p>
            <a className="button button--orange" href="/">Tillbaka till hemsidan</a>
          </div>
        ) : (
          <>
            <h1>Intresseanmälan</h1>
            <h2>Person uppgifter</h2>
            <form className="interest-form" onSubmit={submit}>
              <label>Namn<input name="name" autoComplete="name" required /></label>
              <label>E-post<input name="email" type="email" autoComplete="email" required /></label>
              <label>Telefon<input name="phone" type="tel" autoComplete="tel" /></label>
              <label>Aktivitet<input name="service" defaultValue={service} /></label>
              <label>Meddelande<textarea name="message" rows="4" /></label>
              <button className="button button--orange" type="submit">Skicka intresseanmälan</button>
            </form>
            <p className="form-note">Demoläge – uppgifterna sparas eller skickas inte.</p>
          </>
        )}
      </section>
    </PublicLayout>
  );
}

const adminSections = [
  { title: "Kunden", href: "/admin/customers" },
  { title: "Arbetare", href: "/admin/workers" },
  { title: "Meddelande", href: "/admin/messages" },
  { title: "Inställningar", href: "/admin/settings" },
  { title: "Konto", href: "/admin/account" },
];

function AdminShell({
  children,
  active,
  onPrevious,
  onNext,
  previousIcon = "/images/admin-arrow-left.svg",
  nextIcon = "/images/admin-arrow-right.svg",
}) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Logo admin />
        <nav className="admin-nav" aria-label="Administratörsmeny">
          {adminSections.map((section) => (
            <a
              className={active === section.href ? "is-active" : ""}
              href={section.href}
              key={section.href}
            >
              {section.title}
            </a>
          ))}
        </nav>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-route-controls">
            {onPrevious && (
              <button
                className="admin-route-control admin-route-control--previous"
                type="button"
                onClick={onPrevious}
                aria-label="Gå till föregående sida"
              >
                <img src={previousIcon} alt="" />
              </button>
            )}
            {onNext && (
              <button
                className="admin-route-control admin-route-control--next"
                type="button"
                onClick={onNext}
                aria-label="Gå till nästa sida"
              >
                <img src={nextIcon} alt="" />
              </button>
            )}
          </div>
          <div className="admin-profile">
            <img className="admin-profile__icon" src="/images/admin-account.svg" alt="" />
            <div>
              <strong>Jennifer</strong>
              <span>Arrangör</span>
            </div>
          </div>
          <a className="logout-button" href="/">
            Logga ut
          </a>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}

function AdminDashboard() {
  return (
    <AdminShell active="/admin">
      <div className="empty-bookings">
        <p>Klick på knappen för att hitta bokningar</p>
        <img src="/images/admin-empty.svg" alt="" />
        <a className="button button--orange" href="/admin/bookings">
          Hitta Bokning
        </a>
      </div>
    </AdminShell>
  );
}

function BookingsPage() {
  return (
    <AdminShell
      onPrevious={() => {
        window.location.href = "/admin";
      }}
      onNext={() => {
        window.location.href = "/admin/bookings/per-sjonberg";
      }}
    >
      <div className="bookings-table-wrap">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Kunden</th>
              <th>Bokning</th>
              <th>Antal</th>
              <th>Pris</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>
                  <a
                    className="table-link"
                    href={booking.paid ? `/admin/bookings/${booking.id}` : "/admin/bookings/waiting"}
                  >
                    <strong>{booking.name}</strong>
                    <span>{booking.email}</span>
                  </a>
                </td>
                <td>
                  <a
                    className="table-link"
                    href={booking.paid ? `/admin/bookings/${booking.id}` : "/admin/bookings/waiting"}
                  >
                    <strong>{booking.service}</strong>
                    <span>{booking.date}</span>
                  </a>
                </td>
                <td>{booking.guests}</td>
                <td>{booking.price}</td>
                <td>
                  <span className={`status-pill${booking.paid ? " status-pill--paid" : ""}`}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

function BookingDetailPage({ booking, isWaitingList = false }) {
  const visibleBookings = isWaitingList ? bookings.filter((item) => !item.paid) : [booking];

  return (
    <AdminShell
      onPrevious={() => {
        window.location.href = isWaitingList
          ? `/admin/bookings/${bookings[0].id}`
          : "/admin/bookings";
      }}
      onNext={
        !isWaitingList
          ? () => {
              window.location.href = "/admin/bookings/waiting";
            }
          : undefined
      }
    >
      <div className="booking-detail">
        <h1>Bokning</h1>
        <div className={`booking-cards${isWaitingList ? " booking-cards--stacked" : ""}`}>
          {visibleBookings.map((item) => (
            <article className="booking-card" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span>{item.date}</span>
                <span>{item.guests}</span>
              </div>
              <div className="booking-card__service">
                <strong>{item.service}</strong>
                {isWaitingList && <span className="booking-card__status">Väntar för svar</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

function AdminPlaceholder({ title, href }) {
  return (
    <AdminShell active={href}>
      <div className="admin-placeholder">
        <h1>{title}</h1>
        <p>Den här vyn är redo att kopplas till Loimus administrationssystem.</p>
        <a className="button button--orange" href="/admin">
          Tillbaka till översikt
        </a>
      </div>
    </AdminShell>
  );
}

function AdminApp() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/admin";
  if (path === "/admin" || path === "/admin/home") return <AdminDashboard />;
  if (path === "/admin/bookings") return <BookingsPage />;
  if (path === "/admin/bookings/waiting") {
    return <BookingDetailPage isWaitingList />;
  }
  if (path.startsWith("/admin/bookings/")) {
    const id = path.split("/").at(-1);
    const booking = bookings.find((item) => item.id === id);
    if (booking) return <BookingDetailPage booking={booking} />;
    return <AdminPlaceholder title="Bokning hittades inte" href="/admin/bookings" />;
  }

  const section = adminSections.find((item) => item.href === path);
  if (section) return <AdminPlaceholder title={section.title} href={section.href} />;
  return <AdminDashboard />;
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/admin")) return <AdminApp />;
  if (path === "/") return <HomePage />;
  if (path === "/boka-bastu" || path === "/bastu") return <SaunaPage />;
  if (path === "/camping") return <CampingPage />;
  if (path === "/upplevelser" || path === "/upplevelse-paket") return <ExperiencesPage />;
  if (path === "/boka-hela-loimus") return <VenuePage />;
  if (path === "/eventkalender") return <EventsPage />;
  if (path === "/om-oss") return <AboutPage />;
  if (path === "/utforska-garden") return <FarmPage />;
  if (path === "/intresseanmalan") return <InterestPage />;
  if (path === "/bekrafta-bokning") return <BookingReviewPage />;
  if (path === "/swish") return <SwishPage />;
  if (path === "/bokning-bekraftad") return <BookingSuccessPage />;
  return <HomePage />;
}

createRoot(document.getElementById("root")).render(<App />);
