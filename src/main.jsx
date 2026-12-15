import React, { useEffect, useRef, useState } from "react";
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
    side: "right",
  },
  {
    id: "camping",
    title: "Friluft camping",
    image: "/images/camping.png",
    imageAlt: "Tält på en campingplats i skogen",
    copy: "Bo hos oss på ett sätt som passar just dig. Välj ett av våra campingområden. Oavsett om du vill ha naturkänsla eller lite mer komfort får du ett smidigt och familjevänligt boende med tillgång till restauranger och massor av aktiviteter direkt på området.",
    action: "Skicka intresseanmälan",
    side: "left",
  },
  {
    id: "upplevelser",
    title: "Upplev sällskap med dina kära runt en mysig brasa",
    image: "/images/campfire.png",
    imageAlt: "En sprakande brasa vid tält och campingstolar",
    copy: "Njut av bål och möjlighet att grilla i ett av våra campingområden. Efter en bra äventyrsdag kan du slå dig ner framför elden och koppla av.",
    action: "Skicka intresseanmälan",
    side: "right",
  },
  {
    id: "vandring",
    title: "Vandring",
    image: "/images/hiking.png",
    imageAlt: "Vandrare på en skogsstig",
    copy: "Ta dig till skogen och vandra i Holmön i Umeå. Upplevelseplatsen Kvarnfallet ligger i ett område med spännande Tivedsnatur och har en rik kulturhistoria. Det är en mysig och uppskattad picknickplats och en utgångspunkt för vandringsleder i olika längd och svårigheter.",
    action: "Boka vandring",
    side: "left",
  },
  {
    id: "grill",
    title: "Grillplats",
    image: "/images/grill.png",
    imageAlt: "Grillplats med eld och ved",
    copy: "För en trevlig fika- eller grillstund, ta gärna med en matkorg. Här finns flera sitt- och bänkplatser, tre iordningsställda grillplatser och vindskydd. Platsen är tillgänglighetsanpassad med gångvägar till dammen, grillplatserna och kolmileplatsen. Här finns även en torrdass.",
    action: "Boka grillplats",
    side: "right",
  },
  {
    id: "pizza",
    title: "Lär dig att göra din egen pizza",
    image: "/images/pizza.png",
    imageAlt: "Pizza som gräddas i en vedeldad ugn",
    copy: "Lär dig göra din egen vedugnsbakade pizza. Du får guidning i hur du får till den bästa värmen, bästa degen och godaste pizzan.",
    action: "Boka baka pizza",
    side: "left",
  },
  {
    id: "yoga",
    title: "Avslappna och träna yoga hos oss",
    image: "/images/yoga.png",
    imageAlt: "En grupp som tränar yoga utomhus i solnedgången",
    copy: "Slappna av i kroppen och håll dig i mjuka rörelser med vår yogagrupp. Koppla av från stressig vardag och glöm telefonen med 40–60 minuter av yogaövning. Kom med dina kompisar och träffa nya.",
    action: "Boka yogapass",
    side: "right",
  },
  {
    id: "foretag",
    title: "För företaget",
    image: "/images/conference.png",
    imageAlt: "En grupp samlad till en presentation",
    copy: "Ta med ditt arbetslag på en härlig dag ut till Holmön. Kombinera arbete med återhämtning och gruppstärkande, roliga aktiviteter. Vi skräddarsyr dagen efter era behov och önskemål.",
    action: "Skicka intresseanmälan",
    side: "left",
  },
  {
    id: "brollop",
    title: "Bröllop",
    image: "/images/wedding.png",
    imageAlt: "Brudpar på en lantlig gård",
    copy: "Skapa ett unikt minne för en speciell dag. Du har möjlighet att hyra hela lokalen och fira bröllopsdagen i en mysig miljö med natur och frihetskänsla.",
    action: "Skicka intresseanmälan",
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

function ActivityDialog({ dialog, onClose, onRequestBooking }) {
  const dialogRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (dialog && dialogElement && !dialogElement.open) dialogElement.showModal();
    if (!dialog && dialogElement?.open) dialogElement.close();
    setSubmitted(false);
  }, [dialog]);

  function submitInquiry(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <dialog
      className="booking-dialog"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <button className="dialog-close" type="button" aria-label="Stäng" onClick={onClose}>
        ×
      </button>
      {dialog?.mode === "details" ? (
        <div className="activity-detail">
          <img src={dialog.activity.image} alt={dialog.activity.imageAlt} />
          <p className="eyebrow">Loimus</p>
          <h2>{dialog.activity.title}</h2>
          <p className="dialog-intro">{dialog.activity.copy}</p>
          <button
            className="button button--orange"
            type="button"
            onClick={() => onRequestBooking(dialog.activity.title)}
          >
            {dialog.activity.action}
          </button>
        </div>
      ) : submitted ? (
        <div className="dialog-success">
          <p className="eyebrow">Loimus</p>
          <h2>Tack för ditt intresse!</h2>
          <p>
            Demoformuläret är klart. Ingen bokning har skickats eftersom ett
            bokningssystem inte är anslutet.
          </p>
          <button className="button button--orange" type="button" onClick={onClose}>
            Stäng
          </button>
        </div>
      ) : (
        <>
          <p className="eyebrow">Loimus</p>
          <h2>Bokningsförfrågan</h2>
          <p className="dialog-intro">
            Berätta hur vi kan hjälpa dig:{" "}
            <strong>{dialog?.title || "din upplevelse"}</strong>
          </p>
          <form className="inquiry-form" onSubmit={submitInquiry}>
            <label>
              Namn
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              E-post
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Meddelande
              <textarea name="message" rows="3" placeholder="Datum, antal personer eller frågor" />
            </label>
            <button className="button button--orange" type="submit">
              Skicka intresseanmälan
            </button>
            <p className="form-note">Demoläge – uppgifterna sparas eller skickas inte.</p>
          </form>
        </>
      )}
    </dialog>
  );
}

function ActivitySection({ activity, onBook, onDetails }) {
  return (
    <section
      className={`activity-row activity-row--${activity.side}`}
      id={activity.id}
      aria-labelledby={`${activity.id}-title`}
    >
      <div className="activity-copy">
        <h2 id={`${activity.id}-title`}>{activity.title}</h2>
        <p>{activity.copy}</p>
        <button
          className="button button--outline"
          type="button"
          onClick={() => onDetails(activity)}
        >
          Visa mer <span aria-hidden="true">›</span>
        </button>
        <button className="button button--orange" onClick={() => onBook(activity.title)}>
          {activity.action}
        </button>
      </div>
      <img className="activity-image" src={activity.image} alt={activity.imageAlt} loading="lazy" />
    </section>
  );
}

function PublicSite() {
  const [dialog, setDialog] = useState(null);

  function requestBooking(title) {
    setDialog({ mode: "request", title });
  }

  return (
    <>
      <main className="public-site">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero__image" src="/images/sauna-hero.png" alt="" />
          <header className="site-header">
            <Logo />
            <nav className="site-nav" aria-label="Huvudmeny">
              <a href="#camping">Camping</a>
              <a href="#upplevelser">Upplevelse paket</a>
              <a href="#foretag">Boka hela Loimus</a>
              <a href="#yoga">Eventkalender</a>
            </nav>
          </header>
          <div className="hero__content">
            <h1 id="hero-title">Vedeldad bastu vid havet</h1>
            <p>Avsläpp dig från kyl väder och njuta av bastu ensam eller i gemensam sällskap.</p>
            <button className="button button--orange" onClick={() => requestBooking("bastu")}>
              Boka Bastu
            </button>
          </div>
        </section>

        <div className="activities">
          {activities.map((activity) => (
            <ActivitySection
              key={activity.id}
              activity={activity}
              onBook={requestBooking}
              onDetails={(selected) => setDialog({ mode: "details", activity: selected })}
            />
          ))}
        </div>

        <footer className="site-footer" id="about">
          <div>
            <h2>Om oss</h2>
            <a href="#about">Kontakt uppgifter</a>
          </div>
          <div>
            <h2>Hjälp</h2>
            <a href="#about">FAQ – Vanliga frågor</a>
            <a href="#about">Avbokningsvillkor</a>
            <a href="#about">Nyhetsbrev</a>
          </div>
          <div>
            <h2>Hitta hit</h2>
            <a href="#camping">Hur kommer man hit?</a>
            <a href="#upplevelser">Utforska gården</a>
          </div>
          <div>
            <h2>Följ Loimus</h2>
            <a href="#about">Kundrecensioner</a>
            <a href="#about">Sociala medier</a>
          </div>
          <a className="admin-entry" href="/admin">
            Admin
          </a>
        </footer>
      </main>
      <ActivityDialog
        dialog={dialog}
        onClose={() => setDialog(null)}
        onRequestBooking={requestBooking}
      />
    </>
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
              <button type="button" onClick={onPrevious} aria-label="Föregående vy">
                <img src={previousIcon} alt="" />
              </button>
            )}
            {onNext && (
              <button type="button" onClick={onNext} aria-label="Nästa vy">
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
    <AdminShell>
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
      previousIcon="/images/admin-chevron-left.svg"
      nextIcon="/images/admin-chevron-right.svg"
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
      previousIcon={isWaitingList ? "/images/admin-arrow-back.svg" : "/images/admin-arrow-left.svg"}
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
  return window.location.pathname.startsWith("/admin") ? <AdminApp /> : <PublicSite />;
}

createRoot(document.getElementById("root")).render(<App />);
