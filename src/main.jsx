import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const activities = [
  {
    id: "bastu",
    title: "Uppleva en varm stund i vår bastu",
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
    image: "/images/pizza.png",
    imageAlt: "Tält vid vattnet på en campingplats",
    copy: "Bo hos oss på ett sätt som passar just dig. Välj ett av våra campingområden. Oavsett om du vill ha naturkänsla eller lite mer komfort får du ett smidigt och familjevänligt boende med tillgång till restauranger och massor av aktiviteter direkt på området. Här bor du inte bara; du har upplevelser runt varje hörn.",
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
    copy: "Njuta av bål och möjlighet att grilla i ett av våra camping området. Efter en bra äventyr dag sätta dig framför bål i en av våras utomhus vedeld. Du kan vara själv eller ha sällskap av dina släckningar och kära.",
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
    copy: "Ta dig till skogen och vandra i Holmön i Luleå. Upplevelseplatsen Kvarnfallet ligger i ett område med spännande Tivedsnatur och har en rik kulturhistoria. Det är en mysig och uppskattad picknickplats och en utgångspunkt för vandringsleder i olika längd och svårigheter.",
    action: "Boka vandring",
    href: "/upplevelser#vandring",
    actionHref: "/boka?service=Vandring",
    side: "left",
  },
  {
    id: "grill",
    title: "Grillplats",
    image: "/images/grill.png",
    imageAlt: "Grillplats med eld och ved",
    copy: "För en trevlig fika- eller grillstund Ta gärna med en matkorg, här finns flera sitt- och bänkplatser, tre iordningsställda grillplatser och vindskydd. Platsen är tillgänglighetsanpassad med gångvägar till både dammen, grillplatser och kolmileplatsen. Här finns även en torrdass.",
    action: "Boka grillplats",
    href: "/upplevelser#grill",
    actionHref: "/boka?service=Grillplats",
    side: "right",
  },
  {
    id: "pizza",
    title: "Lär dig att göra din egen pizza",
    image: "/images/camping.png",
    imageAlt: "Pizza som gräddas i en vedeldad ugn",
    copy: "Lär dig göra din egen vedugnsbakad pizza, du får guidning i hur du får till den bästa värmen, bästa degen och godaste pizzan av Zanichellis pizza.",
    action: "Boka pizza",
    href: "/upplevelser#pizza",
    actionHref: "/boka?service=Pizza",
    side: "left",
  },
  {
    id: "yoga",
    title: "Avslappna och träna Yoga hos oss",
    image: "/images/yoga.png",
    imageAlt: "En grupp som tränar yoga utomhus i solnedgången",
    copy: "Slappna av kroppen och hålla dig y mjuka rörelse med vår yoga träningsgrupp. Koppla av från stressig vardag och glöm telefonen med 40-60 minuter av yoga övning. Kom med dina kompisar och nya kompisar. Längd: 45 min | 60 min. Pris: 4900 kr | 5900 kr exkl moms. Över 20 pers 5900 kr | 6900 kr exkl moms.",
    action: "Boka yogapass",
    href: "/upplevelser#yoga",
    actionHref: "/boka?service=Yoga",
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
    copy: "Ska en unik minne till en special dag. Du har möjlighet att hyra hela lokalen och fira din längtade bröllopsdagen. Upplev en minne för alltid i en mysigt stället med natur och frihet känsla. På ön ni kan bli av kopplad från resten av varden och leva deras egna moment. Om väder tillåten no kan säga: “JA” med en strålande solnedgången med deras favorit musiksom backgrund.",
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
      <div><a href="/om-oss">Om oss</a><a href="/om-oss">Kontakt uppgifter</a></div>
      <div><a href="/om-oss">FAQ- Vanliga frågor</a><span>Avbokning villkor</span><span>Nyhestbrev</span></div>
      <div><a href="/om-oss">Hur kommer man hit?</a><a href="/utforska-garden">Utforska gården</a></div>
      <div><a href="/om-oss">Kunden resention</a></div>
      <div><span>Sociala medier</span></div>
    </footer>
  );
}

function PublicLayout({ children, showFooter = true }) {
  return (
    <main className="public-site">
      <PublicHeader />
      <PageArrows />
      {children}
      {showFooter && <PublicFooter />}
    </main>
  );
}

function PageTitle({ children }) {
  return (
    <div className="page-title">
      <h1>{children}</h1>
    </div>
  );
}

function PageArrows() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const previousPages = {
    "/boka-bastu": { href: "/", title: "Startsidan" },
    "/bastu": { href: "/", title: "Startsidan" },
    "/camping": { href: "/boka-bastu", title: "Boka bastu" },
    "/upplevelser": { href: "/camping", title: "Camping" },
    "/upplevelse-paket": { href: "/camping", title: "Camping" },
    "/boka-hela-loimus": { href: "/upplevelser", title: "Upplevelse paket" },
    "/eventkalender": { href: "/boka-hela-loimus", title: "Boka hela Loimus" },
    "/om-oss": { href: "/eventkalender", title: "Eventkalender" },
    "/utforska-garden": { href: "/om-oss", title: "Om oss" },
  };
  const previousPage = previousPages[path];
  if (!previousPage) return null;

  return (
    <nav className="page-arrows" aria-label="Sidnavigering">
      <a className="page-back-link" href={previousPage.href}>
        <span className="page-back-link__arrow" aria-hidden="true">←</span>
        <span>Tillbaka till {previousPage.title}</span>
      </a>
    </nav>
  );
}

function ActivitySection({ activity }) {
  return (
    <section
      className={`activity-row activity-row--${activity.side}${activity.tone ? ` activity-row--${activity.tone}` : ""}${activity.showMore === false ? " activity-row--no-more" : ""}`}
      id={activity.id}
      aria-labelledby={`${activity.id}-title`}
    >
      <div className="activity-copy">
        <h2 id={`${activity.id}-title`}>{activity.title}</h2>
        <p>{activity.copy}</p>
        <div className="activity-actions">
          <a className="button button--orange" href={activity.actionHref}>
            {activity.action}
          </a>
          {activity.showMore !== false && (
            <a className="button button--outline" href={activity.href}>
              Läs mer <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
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
          <h1 id="hero-title">Vedeldad bastu<br className="hero-desktop-break" /> vid havet</h1>
          <p>Avsläppa dig från kyl väder och njuta av bastu<br className="hero-desktop-break" /> ensam eller i gemensam sällskap.</p>
          <a className="button button--orange" href="/boka-bastu">
            Boka Bastu
          </a>
        </div>
      </section>
      <div className="activities home-activities">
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
  const campingActivities = [
    { ...activities.find((activity) => activity.id === "camping"), image: "/images/figma/camping-tents.png", side: "left", tone: "clay", showMore: false },
    { ...activities.find((activity) => activity.id === "upplevelser"), image: "/images/figma/camping-fire.png", side: "right", tone: "sand", title: "Upplev sällskap med dina kära runt en mysig bålen", showMore: false },
  ];
  return (
    <PublicLayout>
      <PageTitle>Camping</PageTitle>
      <div className="camping-page">
        <FeatureRows items={campingActivities} />
      </div>
    </PublicLayout>
  );
}

function ExperiencesPage() {
  const experienceActivities = [
    { ...activities.find((activity) => activity.id === "vandring"), image: "/images/figma/experience-walking.png", side: "right", tone: "green", showMore: false },
    { ...activities.find((activity) => activity.id === "grill"), image: "/images/figma/experience-grill.png", side: "left", tone: "green", showMore: false },
    { ...activities.find((activity) => activity.id === "pizza"), image: "/images/figma/experience-pizza.png", side: "right", tone: "sand", showMore: false },
    { ...activities.find((activity) => activity.id === "yoga"), image: "/images/figma/experience-yoga.png", side: "left", tone: "pink", showMore: false },
  ];
  return (
    <PublicLayout>
      <PageTitle>Upplevelse paket</PageTitle>
      <div className="experience-page">
        <img className="experience-decoration experience-decoration--guideline" src="/images/figma/experience-guideline.png" alt="" />
        <img className="experience-decoration experience-decoration--steps" src="/images/figma/experience-steps.svg" alt="" />
        <img className="experience-decoration experience-decoration--walk" src="/images/figma/experience-walk.svg" alt="" />
        <img className="experience-decoration experience-decoration--pizza" src="/images/figma/experience-pizza-icons.svg" alt="" />
        <div className="experience-yoga-mark" aria-hidden="true">
          <img src="/images/figma/experience-yoga-head.svg" alt="" />
          <img src="/images/figma/experience-yoga-arms.svg" alt="" />
          <img src="/images/figma/experience-yoga-torso.svg" alt="" />
          <img src="/images/figma/experience-yoga-legs.svg" alt="" />
        </div>
        <FeatureRows items={experienceActivities} />
      </div>
    </PublicLayout>
  );
}

function VenuePage() {
  const companyActivity = activities.find((activity) => activity.id === "foretag");
  const weddingActivity = activities.find((activity) => activity.id === "brollop");
  return (
    <PublicLayout>
      <PageTitle>Boka hela Loimus</PageTitle>
      <section className="venue-page">
        <div className="venue-gallery" aria-label="Bilder från företagsevent">
          <img src="/images/figma/venue-company-1.png" alt="Föreläsning för en grupp" />
          <img src="/images/figma/venue-company-2.png" alt="Möte runt ett bord" />
          <img src="/images/figma/venue-company-3.png" alt="Kollegor planerar tillsammans" />
        </div>
        <article className="venue-company">
          <h2>För Företaget</h2>
          <p>Ta med ditt arbetslag på en härlig dag ut till Holmön, kombinera arbete med återhämtning &amp; gruppstärkande roliga aktiviteter. Vi skräddarsyr dagen efter era behov och önskemål. Se dom olika aktiviteterna och markera det som ni önskar så styr vi upp dagen åt er.</p>
          <div className="venue-details">
            <ul>
              <li>Dukning</li><li>Projektor och whiteboard</li><li>Stolar och bord</li><li>Högtalare, mikrofon</li>
              <li>Öppen golvyta för rörelse</li><li>Plats ute i naturen med sittplatser</li><li>Mat</li><li>Öppen bar</li>
              <li>Middag två eller tre rätters</li><li>Lunch buffe</li><li>Fika, frukt och snax</li><li>Nått från grillen</li><li>Mat över öppen eld</li>
            </ul>
            <div>
              <p>Färdigt Lyxpaketet för företaget: "Så Mycket Bättre"</p>
              <p>Starta dagen &amp; den tidiga morgonen med smörgås &amp; kaffe, landa, följt av möte kring långbordet i vår loge. Sedan blir gruppen guidad på en enkel naturvandring ut till havet där vilda kocken möter upp och ger en introduktion till hur vi bäst lagar våra lokala råvaror över öppen eld som vi sedan får smaka på och avnjuta till lunch. På vandringen tillbaka bjuds gruppen på en överraskning, en aktivitet som vi förberett. När ni kommer tillbaka är bastun varm och det finns möjlighet till kallbad, vila i hängmattan eller ta en kaffe i trädgården. Innan avresa så är det middag i logen med livemusik. Så mycket bättre kan det inte bli!</p>
            </div>
          </div>
          <a className="button button--orange" href={companyActivity.actionHref}>{companyActivity.action}</a>
        </article>
        <FeatureRows items={[{ ...weddingActivity, image: "/images/figma/venue-wedding.png", side: "left", tone: "plain", showMore: false }]} />
      </section>
    </PublicLayout>
  );
}

function EventsPage() {
  const events = ["Musik på sanden", "Pizza & bärs", "Skotervåffel café"];
  return (
    <PublicLayout>
      <PageTitle>Eventkalender</PageTitle>
      <section className="events-page" aria-label="Kommande event">
        <div className="event-list">
          {events.map((event) => <p key={event}>{event}</p>)}
        </div>
      </section>
    </PublicLayout>
  );
}

function AboutPage() {
  return (
    <PublicLayout>
      <section className="about-page">
        <h1>Om oss</h1>
        <p>Loimos Bastuträdgård ska bli en unik mötesplats där natur, mat, hälsa och gemenskap förenas i en genuin skärgårdsmiljö. Verksamheten erbjuder upplevelsebaserade paket för grupper med fokus på återhämtning, lokala smaker och naturupplevelser.</p>
        <h2 id="hitta-hit">Ta sig hit</h2>
        <p>Du tar dig till Holmön från Umeå genom att först åka till färjeläget i Norrfjärden norr om Umeå och därifrån ta vägfärjan över Kvarken. Färjan på Holmöleden är avgiftsfri och överfarten tar cirka 45 minuter.</p>
        <p><strong>Holmöbyaväg 25, Holmön 91803 Sverige</strong></p>
        <div className="about-tabs">
          <a href="#recensioner">Recensioner</a><a href="#faq">FAQ- Vanliga frågor</a><a href="#kontakt">Kontakt uppgifter</a>
        </div>
        <div className="about-details">
          <div id="recensioner" className="reviews">
            <span aria-label="5 av 5 stjärnor">★★★★★</span>
            <button type="button">Betygsätt denna plats</button>
          </div>
          <section id="faq"><h2>FAQ- Vanliga frågor</h2><p>Har du frågor om bokning, tillgänglighet eller avbokningsvillkor? Kontakta oss så hjälper vi dig.</p></section>
          <section id="kontakt"><h2>Kontakt uppgifter</h2><a href="mailto:hej@loimus.se">hej@loimus.se</a><a className="button button--sand" href="mailto:hej@loimus.se">Ställa en fråga</a></section>
        </div>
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
    detailImage: "/images/sauna-groups-detail.png",
    duration: "2 timmar",
    details: "Bastu tillsammans med andra gäster.",
    price: "80 kr per person",
  },
  {
    id: "badtunna",
    title: "Badtunna",
    image: "/images/sauna-hot-tub.png",
    detailImage: "/images/sauna-hot-tub-detail.png",
    duration: "2 timmar",
    details: "Njut av värmen med utsikt över vattnet.",
    price: "250 kr per person",
  },
];

function SaunaPage() {
  return (
    <PublicLayout>
      <PageTitle>Boka bastu</PageTitle>
      <section className="sauna-page">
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

const calendarWeekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const calendarMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function DateTimeCalendar({ date, onDateChange, time, onTimeChange, idPrefix = "booking" }) {
  const [month, setMonth] = useState(new Date(2027, 0, 1));
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const monthDate = (day) => `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  function moveMonth(offset) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }

  return (
    <div className="date-picker">
      <div className="date-picker__header">
        <button type="button" onClick={() => moveMonth(-1)} aria-label="Föregående månad">‹</button>
        <strong>{calendarMonths[month.getMonth()]}, {month.getFullYear()}</strong>
        <button type="button" onClick={() => moveMonth(1)} aria-label="Nästa månad">›</button>
      </div>
      <div className="date-picker__grid" role="group" aria-label="Välj datum">
        {calendarWeekdays.map((day) => <span className="date-picker__weekday" key={day}>{day}</span>)}
        {Array.from({ length: firstDay }, (_, index) => <span className="date-picker__empty" key={`empty-${index}`} />)}
        {Array.from({ length: dayCount }, (_, index) => {
          const day = index + 1;
          const value = monthDate(day);
          return (
            <button
              className={date === value ? "is-selected" : ""}
              type="button"
              key={value}
              onClick={() => onDateChange(value)}
              aria-pressed={date === value}
            >
              {day}
            </button>
          );
        })}
      </div>
      <div className="date-picker__time">
        <label htmlFor={`${idPrefix}-time`}>Time</label>
        <select id={`${idPrefix}-time`} value={time} onChange={(event) => onTimeChange(event.target.value)}>
          {["10:00", "12:00", "14:00", "14:30", "16:00", "18:00"].map((slot) => <option key={slot}>{slot}</option>)}
        </select>
        <span>30</span><span>00</span>
      </div>
      <div className="date-picker__actions">
        <button type="button" onClick={() => onDateChange("")}>Clear</button>
        <button type="button" onClick={() => onDateChange(new Date().toISOString().slice(0, 10))}>Today</button>
        <span aria-hidden="true">OK</span>
      </div>
    </div>
  );
}

function SaunaCalendarPanel({ option }) {
  const [date, setDate] = useState("2027-01-17");
  const [time, setTime] = useState("14:00");
  const [guests, setGuests] = useState("2");

  function submitBooking(event) {
    event.preventDefault();
    const booking = {
      service: option.title,
      date,
      time,
      guests,
      price: option.price,
    };
    sessionStorage.setItem("loimus-booking", JSON.stringify(booking));
    window.location.href = "/bekrafta-bokning";
  }

  return (
    <section className="sauna-booking-panel" id={`booking-${option.id}`}>
      <img src={option.detailImage ?? option.image} alt="" loading="lazy" />
      <div className="sauna-booking-panel__details">
        <h2>{option.title}</h2>
        <p>{option.details}</p>
        <p>{option.price} · {option.duration}</p>
        <p className="sauna-observation">Ta med handduk och badkläder. Avbokning kan göras fram till 24 timmar före bokningen.</p>
      </div>
      <form className="sauna-calendar" onSubmit={submitBooking}>
        <DateTimeCalendar date={date} onDateChange={setDate} time={time} onTimeChange={setTime} idPrefix={option.id} />
        <label className="guest-count">Antal personer
          <select value={guests} onChange={(event) => setGuests(event.target.value)}>
            {Array.from({ length: 15 }, (_, index) => <option key={index + 1}>{index + 1}</option>)}
          </select>
        </label>
        <button className="button button--orange" type="submit" disabled={!date}>Boka</button>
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
  const [payment, setPayment] = useState("Kort");
  const hasSelection = Boolean(booking.date);
  const [startHour, startMinute] = String(booking.time).split(":").map(Number);
  const endTime = `${String((startHour + 2) % 24).padStart(2, "0")}:${String(startMinute || 0).padStart(2, "0")}`;

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    sessionStorage.setItem("loimus-payment", payment);
    sessionStorage.setItem("loimus-customer", JSON.stringify({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
    }));
    window.location.href = payment === "Swish" ? "/swish" : "/bokning-bekraftad";
  }

  return (
    <PublicLayout showFooter={false}>
      <section className="checkout-page">
        <div className="checkout-progress" aria-label="Bokningssteg">
          <span className="is-current">1</span><i /><span className="is-current">2</span><i /><span>3</span>
        </div>
        <h1>Gränsa din bokning</h1>
        {!hasSelection && <p className="checkout-notice">Välj datum och tid innan du fortsätter. <a href="/boka-bastu">Tillbaka till datumval</a></p>}
        <form className="checkout-form" onSubmit={submit}>
          <div className="checkout-top">
            <div className="checkout-summary">
              <h2>Din val</h2>
              <strong>{booking.service}</strong>
              <span>Antal personer: {booking.guests}</span>
              <span>Datumet: {booking.date || "Välj datum"}</span>
              <span>Kl: {booking.time} - {endTime}</span>
              <strong>Att betala: {booking.price}</strong>
            </div>
            <div className="checkout-customer">
              <label>Full namn<input name="name" placeholder="Full namn" autoComplete="name" required /></label>
              <label>e-mail<input name="email" type="email" placeholder="e-mail" autoComplete="email" required /></label>
              <label>Mobil nummer<input name="phone" type="tel" placeholder="Mobil nummer" autoComplete="tel" required /></label>
              <label>Adress<input name="address" placeholder="Adress" autoComplete="street-address" required /></label>
              <button className="button button--plain" type="button" onClick={() => document.getElementById("payment")?.scrollIntoView({ behavior: "smooth" })}>
                Bekräfta
              </button>
            </div>
          </div>
          <section className="payment-section" id="payment">
            <h2>Välj batalning metod</h2>
            <fieldset className="payment-methods">
              <legend className="visually-hidden">Välj betalningsmetod</legend>
              <label className={payment === "Kort" ? "is-selected" : ""}>
                <input type="radio" name="payment-method" value="Kort" checked={payment === "Kort"} onChange={() => setPayment("Kort")} />
                Kort
              </label>
              <label className={payment === "Swish" ? "is-selected" : ""}>
                <input type="radio" name="payment-method" value="Swish" checked={payment === "Swish"} onChange={() => setPayment("Swish")} />
                <img className="swish-wordmark" src="/images/figma/swish-logo.png" alt="Swish" />
              </label>
            </fieldset>
            {payment === "Kort" && (
              <div className="card-details">
                <label>Kort nummer<input inputMode="numeric" placeholder="1234  1234  1234  1234" required /></label>
                <label>Giltighetstid<input placeholder="MM/YY" required /></label>
                <label>Säkerhets kod<input inputMode="numeric" placeholder="CVC" required /></label>
                <label className="card-details__name">Kort namnen<input placeholder="Förnamn" required /><input placeholder="Efternamn" required /></label>
              </div>
            )}
          </section>
          <button className="button button--orange checkout-pay" type="submit" disabled={!hasSelection}>Betala</button>
        </form>
      </section>
    </PublicLayout>
  );
}

function BookingSelectionPage() {
  const service = new URLSearchParams(window.location.search).get("service") || "Upplevelse";
  const [date, setDate] = useState("");
  const [time, setTime] = useState("14:00");
  const [guests, setGuests] = useState("2");

  function submit(event) {
    event.preventDefault();
    if (!date) return;
    sessionStorage.setItem("loimus-booking", JSON.stringify({
      service,
      date,
      time,
      guests,
      price: "Pris enligt aktivitet",
    }));
    window.location.href = "/bekrafta-bokning";
  }

  return (
    <PublicLayout showFooter={false}>
      <section className="booking-selection">
        <h1>{service}</h1>
        <p>Välj datum, tid och antal personer för din bokning.</p>
        <form className="booking-selection__form" onSubmit={submit}>
          <DateTimeCalendar date={date} onDateChange={setDate} time={time} onTimeChange={setTime} />
          <label>Antal personer
            <select value={guests} onChange={(event) => setGuests(event.target.value)}>
              {Array.from({ length: 20 }, (_, index) => <option key={index + 1}>{index + 1}</option>)}
            </select>
          </label>
          <button className="button button--orange" type="submit" disabled={!date}>Fortsätt</button>
        </form>
      </section>
    </PublicLayout>
  );
}

function SwishPage() {
  return (
    <main className="swish-page">
      <section className="swish-app" aria-label="Swish betalning">
        <button className="swish-settings" type="button" aria-label="Inställningar">⚙</button>
        <h1>Loimus</h1>
        <img className="swish-app__logo" src="/images/figma/swish-app-logo.png" alt="" />
        <a className="button swish-app__pay" href="/bokning-bekraftad">Swisha</a>
        <div className="swish-app__quick-actions">
          <div><span className="swish-quick-icon">▦</span><span>Visa QR</span></div>
          <div><span className="swish-quick-icon">⌗</span><span>Skanna</span></div>
        </div>
        <nav className="swish-app__nav" aria-label="Swish navigation">
          <span>⌂<small>Hem</small></span><span>▤<small>Förfråga</small></span><span>◷<small>Historik</small></span>
        </nav>
        <div className="swish-app__links">
          <a href="/bekrafta-bokning">Tillbaka</a>
          <a href="/">Avbry</a>
        </div>
      </section>
    </main>
  );
}

function BookingSuccessPage() {
  return (
    <PublicLayout showFooter={false}>
      <section className="success-page">
        <h1>Tack för din bokning</h1>
        <p>Vi har skickat bokning bekräftelse till din mejl.</p>
        <a className="success-home" href="/"><span aria-hidden="true">⌂</span> Till baka till home page</a>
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
    <PublicLayout showFooter={false}>
      <section className="interest-page">
        {submitted ? (
          <div className="interest-success">
            <h1>Tack för din intresseanmälan</h1>
            <p>Vi återkommer till dig så snart vi kan.</p>
            <a className="button button--orange" href="/">Tillbaka till hemsidan</a>
          </div>
        ) : (
          <>
            <h1>Person uppgifter</h1>
            <form className="interest-form" onSubmit={submit}>
              <input type="hidden" name="service" value={service} />
              <label>Full namn<input name="name" placeholder="Full namn" autoComplete="name" required /></label>
              <label>e-mail<input name="email" type="email" placeholder="e-mail" autoComplete="email" required /></label>
              <label>Mobil nummer<input name="phone" type="tel" placeholder="Mobil nummer" autoComplete="tel" required /></label>
              <label>Adress<input name="address" placeholder="Adress" autoComplete="street-address" required /></label>
              <button className="button button--orange" type="submit">Skicka intresseanmälan</button>
            </form>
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
  onPreviousLabel,
  previousIcon = "/images/admin-arrow-left.svg",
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
                aria-label={`Tillbaka till ${onPreviousLabel}`}
              >
                <img src={previousIcon} alt="" />
                <span>Tillbaka till {onPreviousLabel}</span>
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
      onPreviousLabel="Översikt"
      onPrevious={() => {
        window.location.href = "/admin";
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
      onPreviousLabel={isWaitingList ? "Bokning" : "Bokningar"}
      onPrevious={() => {
        window.location.href = isWaitingList
          ? `/admin/bookings/${bookings[0].id}`
          : "/admin/bookings";
      }}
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
  if (path === "/boka") return <BookingSelectionPage />;
  if (path === "/bekrafta-bokning") return <BookingReviewPage />;
  if (path === "/swish") return <SwishPage />;
  if (path === "/bokning-bekraftad") return <BookingSuccessPage />;
  return <HomePage />;
}

createRoot(document.getElementById("root")).render(<App />);
