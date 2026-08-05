import { ScrollHeader } from "./ScrollHeader";

const tickerItems = [
  "АНТИГРАВИЙНАЯ ЗАЩИТА",
  "ПОЛИРОВКА КУЗОВА",
  "ЗАЩИТНЫЕ ПОКРЫТИЯ",
  "РЕМОНТ СТЁКОЛ",
  "КУЗОВНЫЕ РАБОТЫ",
];

const services = [
  {
    number: "01",
    title: "АНТИГРАВИЙНАЯ ЗАЩИТА",
    text: "Оклейка зон риска защитной плёнкой с точной подгонкой по кузову.",
  },
  {
    number: "02",
    title: "ПОЛИРОВКА КУЗОВА И ФАР",
    text: "Возвращаем глубину цвета, блеск и чистое отражение без лишнего съёма лака.",
  },
  {
    number: "03",
    title: "ЗАЩИТНЫЕ ПОКРЫТИЯ",
    text: "Наносим составы для стойкого блеска и более простой повседневной мойки.",
  },
  {
    number: "04",
    title: "РЕМОНТ СТЁКОЛ",
    text: "Работаем со сколами и трещинами, чтобы остановить дальнейшее повреждение.",
  },
  {
    number: "05",
    title: "КУЗОВНЫЕ РАБОТЫ",
    text: "Восстановление повреждённых элементов с вниманием к геометрии и финишу.",
  },
];

const works = [
  {
    code: "01 / REEL",
    title: "КЕРАМИЧЕСКОЕ ПОКРЫТИЕ",
    note: "ФИНИШНАЯ ЗАЩИТА КУЗОВА",
    href: "https://www.instagram.com/dark_territory_irk/reel/DbioB0NI0Em/",
    mediaClass: "work-card__media--ceramic",
  },
  {
    code: "02 / CASE",
    title: "ПОЛИРОВКА КУЗОВА",
    note: "ВОССТАНОВЛЕНИЕ БЛЕСКА",
    href: "https://www.instagram.com/p/Bxz5SvFBlBu/",
    mediaClass: "work-card__media--polish",
  },
  {
    code: "03 / CASE",
    title: "ВОССТАНОВЛЕНИЕ АРОК",
    note: "КУЗОВНЫЕ РАБОТЫ",
    href: "https://www.instagram.com/p/CaL2vIeIePw/",
    mediaClass: "work-card__media--body",
  },
  {
    code: "04 / CASE",
    title: "ЗАЩИТА ДЕТАЛЕЙ",
    note: "АНТИГРАВИЙНАЯ ПЛЁНКА",
    href: "https://www.instagram.com/p/Bx-SWdnJ8Ll/",
    mediaClass: "work-card__media--film",
  },
];

function TickerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={hidden || undefined}>
      {tickerItems.map((item) => (
        <span className="ticker__item" key={item}>
          {item}<i aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main id="top">
      <ScrollHeader />

      <section className="hero-frame" aria-label="Dark Territory">
        <picture>
          <source media="(max-width: 700px)" srcSet="/dark-territory-hero-mobile.png" />
          <img
            className="hero-frame__image"
            src="/dark-territory-hero.png"
            alt="Жёлтый Honda Civic с чёрным капотом в тёмной мастерской Dark Territory"
            fetchPriority="high"
          />
        </picture>
        <div className="hero-frame__shade" aria-hidden="true" />
        <p className="hero-frame__caption">ПОЛИРОВКА · ЗАЩИТА · ШЕЛЕХОВ</p>
        <a className="hero-frame__scroll" href="#services" aria-label="К услугам">
          <span>ЛИСТАЙТЕ</span><i aria-hidden="true" />
        </a>
      </section>

      <div className="ticker" aria-label="Услуги Dark Territory">
        <div className="ticker__track"><TickerGroup /><TickerGroup hidden /></div>
      </div>

      <section className="intro section-shell" id="services">
        <div className="intro__meta reveal">
          <span>АВТОМОБИЛЬНАЯ МАСТЕРСКАЯ</span>
          <span>ШЕЛЕХОВ · 1-Й КВАРТАЛ, 10/2</span>
        </div>
        <div className="intro__grid">
          <h1 className="display-title reveal">
            <span>ТЁМНАЯ</span>
            <span>ТЕРРИТОРИЯ</span>
          </h1>
          <div className="intro__copy reveal">
            <span className="yellow-rule" aria-hidden="true" />
            <p>МЕСТО, ГДЕ АВТОМОБИЛЬ ПОЛУЧАЕТ ЗАЩИТУ, ЧИСТЫЙ ФИНИШ И ВНИМАНИЕ К КАЖДОЙ ДЕТАЛИ.</p>
          </div>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <article className="service-row reveal" key={service.number}>
              <span className="service-row__number">{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.text}</p>
              <Arrow />
            </article>
          ))}
        </div>
      </section>

      <section className="works section-shell" id="works">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">ИЗ МАСТЕРСКОЙ</span>
            <h2 className="display-title display-title--small">РАБОТЫ</h2>
          </div>
          <p>РЕАЛЬНЫЕ ПУБЛИКАЦИИ DARK TERRITORY. НАЖМИТЕ НА КАРТОЧКУ, ЧТОБЫ ОТКРЫТЬ РАБОТУ В INSTAGRAM.</p>
        </div>

        <div className="works-grid">
          {works.map((work) => (
            <a className="work-card reveal" href={work.href} target="_blank" rel="noreferrer" key={work.href}>
              <div className={`work-card__media ${work.mediaClass}`} aria-hidden="true">
                <img src="/dark-territory-logo.png" alt="" />
              </div>
              <div className="work-card__top"><span>{work.code}</span><Arrow /></div>
              <div className="work-card__bottom"><span>{work.note}</span><h3>{work.title}</h3></div>
            </a>
          ))}
        </div>
        <a className="text-link reveal" href="https://www.instagram.com/dark_territory_irk/" target="_blank" rel="noreferrer">
          ВСЕ РАБОТЫ В INSTAGRAM <Arrow />
        </a>
      </section>

      <section className="manifesto">
        <div className="manifesto__mark reveal"><img src="/dark-territory-logo.png" alt="" /></div>
        <p className="display-title display-title--quote reveal">НЕ МАСКИРУЕМ РЕЗУЛЬТАТ. ДЕЛАЕМ ТАК, ЧТОБЫ ЕГО БЫЛО ВИДНО.</p>
      </section>

      <section className="contacts section-shell" id="contacts">
        <div className="contacts__top reveal">
          <span>ЗАПИСЬ В МАСТЕРСКУЮ</span>
          <span>ШЕЛЕХОВ</span>
        </div>
        <div className="contacts__body reveal">
          <h2 className="display-title display-title--contact">ОБСУДИМ<br />ВАШ АВТОМОБИЛЬ</h2>
          <div className="contacts__actions">
            <a href="tel:+79628802320">+7 962 880-23-20 <Arrow /></a>
            <a href="https://t.me/DarkTerritory13" target="_blank" rel="noreferrer">НАПИСАТЬ В TELEGRAM <Arrow /></a>
          </div>
        </div>
        <footer>
          <span>© 2026 DARK TERRITORY</span>
          <span>1-Й КВАРТАЛ, 10/2</span>
          <a href="#top">НАВЕРХ ↑</a>
        </footer>
      </section>
    </main>
  );
}
