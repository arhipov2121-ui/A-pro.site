import {
  Phone, Mail, MapPin, Zap, CheckCircle2, Calendar, Award, Flame, Factory, Settings, FileSearch,
  Droplets, Gauge, ClipboardCheck, Cable, Building2, PanelsTopLeft, Cpu, Ruler, ShieldCheck, Truck,
  X, ChevronLeft, ChevronRight, Menu, Users, Server, Wind, Compass, ArrowRight,
} from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import {
  company, heroBadges, pirStages, pirDirections, about, strengths, services, energyCapabilities,
  recentProjects, energyProjects, earlierProjects, gallery, type Project,
} from './data';

const icons: Record<string, ReactNode> = {
  zap: <Zap className="w-6 h-6" />, cable: <Cable className="w-6 h-6" />, building: <Building2 className="w-6 h-6" />,
  factory: <Factory className="w-6 h-6" />, panel: <PanelsTopLeft className="w-6 h-6" />, cpu: <Cpu className="w-6 h-6" />,
  ruler: <Ruler className="w-6 h-6" />, check: <CheckCircle2 className="w-6 h-6" />, shield: <ShieldCheck className="w-6 h-6" />,
  truck: <Truck className="w-6 h-6" />, search: <FileSearch className="w-6 h-6" />, clipboard: <ClipboardCheck className="w-6 h-6" />,
  flame: <Flame className="w-6 h-6" />, droplets: <Droplets className="w-6 h-6" />, settings: <Settings className="w-6 h-6" />,
  gauge: <Gauge className="w-6 h-6" />, server: <Server className="w-6 h-6" />, wind: <Wind className="w-6 h-6" />,
};

type Shot = { src: string; alt: string };

function trackShowContacts() {
  (window as unknown as { ym?: (id: number, action: string, goal: string) => void }).ym?.(110550740, 'reachGoal', 'show_contacts');
}

function SectionTitle({ title, subtitle, dark = false, accent = 'blue' }: { title: string; subtitle?: string; dark?: boolean; accent?: 'blue' | 'orange' }) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <h2 className={`text-3xl md:text-5xl mb-4 ${dark ? 'text-white' : 'text-slate-800'}`}>{title}</h2>
      <div className={`w-24 h-1 mx-auto mb-4 ${accent === 'orange' ? 'bg-gradient-to-r from-orange-500 to-orange-400' : dark ? 'bg-white/50' : 'bg-gradient-to-r from-blue-600 to-blue-400'}`} />
      {subtitle && <p className={`text-lg md:text-xl max-w-3xl mx-auto ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
    </div>
  );
}

function ProjectCard({ p, onOpen, dark = false }: { p: Project; onOpen: (shots: Shot[], i: number) => void; dark?: boolean }) {
  const photos = p.photos ?? [];
  return (
    <article className={`rounded-2xl overflow-hidden flex flex-col ${dark ? 'bg-white/5 border border-white/10' : 'bg-white shadow-lg border border-slate-100'}`}>
      {photos.length > 0 && (
        <div className={`grid gap-0.5 ${photos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {photos.slice(0, 4).map((ph, i) => (
            <button
              key={ph.src}
              type="button"
              onClick={() => onOpen(photos, i)}
              className={`relative overflow-hidden ${photos.length === 1 ? 'h-56' : photos.length === 2 ? 'h-48' : 'h-32 md:h-36'} cursor-zoom-in`}
              aria-label={`Открыть фото: ${ph.alt}`}
            >
              <img src={`${ph.src}_s.webp`} alt={ph.alt} loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </button>
          ))}
        </div>
      )}
      <div className="p-6 flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`inline-flex items-center gap-1.5 text-sm px-3 py-1 rounded-full ${dark ? 'bg-orange-600 text-white' : 'bg-blue-50 text-blue-800'}`}>
            <Calendar className="w-4 h-4" />{p.year}
          </span>
          {p.tag && <span className="text-sm px-3 py-1 rounded-full bg-amber-100 text-amber-800">{p.tag}</span>}
        </div>
        <h3 className={`text-xl mb-2 leading-tight ${dark ? 'text-white' : 'text-slate-800'}`}>{p.title}</h3>
        <p className={`flex items-start gap-2 text-sm mb-4 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
          <MapPin className={`w-4 h-4 mt-0.5 flex-shrink-0 ${dark ? 'text-orange-400' : 'text-blue-600'}`} />{p.location}
        </p>
        {p.client && (
          <p className={`text-sm mb-4 ${dark ? 'text-slate-300' : 'text-slate-600'}`}><span className={dark ? 'text-slate-400' : 'text-slate-500'}>Заказчик:</span> {p.client}</p>
        )}
        <ul className="space-y-2">
          {p.works.map((w) => (
            <li key={w} className={`flex items-start gap-2 text-sm ${dark ? 'text-slate-200' : 'text-slate-700'}`}>
              <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${dark ? 'text-green-400' : 'text-green-600'}`} />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Lightbox({ shots, index, onClose, setIndex }: { shots: Shot[]; index: number; onClose: () => void; setIndex: (i: number) => void }) {
  const n = shots.length;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((index + 1) % n);
      if (e.key === 'ArrowLeft') setIndex((index - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [index, n, onClose, setIndex]);
  const s = shots[index];
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={s.alt}>
      <button type="button" className="absolute top-4 right-4 text-white p-2" onClick={onClose} aria-label="Закрыть"><X className="w-8 h-8" /></button>
      {n > 1 && (
        <button type="button" className="absolute left-2 md:left-6 text-white p-2" onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + n) % n); }} aria-label="Предыдущее фото">
          <ChevronLeft className="w-10 h-10" />
        </button>
      )}
      <figure className="max-w-6xl max-h-full" onClick={(e) => e.stopPropagation()}>
        <img src={`${s.src}.webp`} alt={s.alt} className="max-h-[85vh] w-auto mx-auto rounded-lg" />
        <figcaption className="text-center text-slate-200 mt-3 text-sm">{s.alt} · {index + 1} / {n}</figcaption>
      </figure>
      {n > 1 && (
        <button type="button" className="absolute right-2 md:right-6 text-white p-2" onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % n); }} aria-label="Следующее фото">
          <ChevronRight className="w-10 h-10" />
        </button>
      )}
    </div>
  );
}

function ContactsModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Контактная информация"
    >
      <div
        className="bg-white text-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 md:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer"
          aria-label="Закрыть"
        >
          <X className="w-6 h-6" />
        </button>
        <h3 className="text-2xl text-blue-950 mb-1">Контакты</h3>
        <p className="text-sm text-slate-500 mb-6">{company.name}</p>

        <div className="space-y-3">
          <a
            href={company.phoneHref}
            className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <div className="bg-blue-600 text-white w-11 h-11 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Телефон</p>
              <p className="text-lg text-blue-950 font-medium">{company.phone}</p>
            </div>
          </a>

          <a
            href={`mailto:${company.email}`}
            className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <div className="bg-blue-600 text-white w-11 h-11 rounded-full flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">E-mail</p>
              <p className="text-lg text-blue-950 font-medium break-all">{company.email}</p>
            </div>
          </a>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50">
            <div className="bg-blue-600 text-white w-11 h-11 rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Адрес</p>
              <p className="text-sm text-slate-700 leading-relaxed">{company.postalCode}, {company.address}</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-5 text-center">
          ИНН {company.inn} · КПП {company.kpp} · ОГРН {company.ogrn}
        </p>
      </div>
    </div>
  );
}

function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { setShow(localStorage.getItem('cookie-ok') !== '1'); } catch { setShow(true); }
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-3 md:p-4">
      <div className="max-w-4xl mx-auto bg-slate-900/95 text-slate-100 text-sm rounded-xl shadow-2xl px-4 py-3 flex flex-col md:flex-row items-start md:items-center gap-3">
        <p className="flex-1">
          Сайт использует cookie и сервис Яндекс.Метрика для статистики посещений. Продолжая пользоваться сайтом, вы соглашаетесь с{' '}
          <a href="/privacy/" className="underline">политикой конфиденциальности</a>.
        </p>
        <button type="button" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg" onClick={() => { try { localStorage.setItem('cookie-ok', '1'); } catch { /* ignore */ } setShow(false); }}>
          Понятно
        </button>
      </div>
    </div>
  );
}

const nav = [
  ['#pir', 'ПИР'],
  ['#services', 'СМР и услуги'],
  ['#projects', 'Проекты'],
  ['#energy', 'Энергетика'],
  ['#gallery', 'Объекты'],
  ['#contacts', 'Контакты'],
];

export default function App() {
  const [lb, setLb] = useState<{ shots: Shot[]; index: number } | null>(null);
  const [menu, setMenu] = useState(false);
  const [contactsVisible, setContactsVisible] = useState(false);
  const [contactsModalOpen, setContactsModalOpen] = useState(false);
  const [contactsTracked, setContactsTracked] = useState(false);

  const open = (shots: Shot[], index: number) => setLb({ shots, index });
  const galleryShots: Shot[] = gallery.map((g) => ({ src: `/images/objects/${g.n}`, alt: g.caption }));

  const fireContactsGoal = () => {
    if (!contactsTracked) {
      trackShowContacts();
      setContactsTracked(true);
    }
  };

  const revealContacts = () => {
    setContactsVisible(true);
    fireContactsGoal();
  };

  const openContactsModal = () => {
    setContactsVisible(true);
    setContactsModalOpen(true);
    fireContactsGoal();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Навигация */}
      <nav className="fixed top-0 inset-x-0 z-30 bg-blue-950/90 backdrop-blur text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 shrink-0" aria-label={company.name}>
            <img src="/images/logo.webp" alt="" width="68" height="40" className="h-10 w-auto" />
            <span className="hidden sm:inline text-lg">{company.name}</span>
          </a>
          <div className="hidden lg:flex items-center gap-6 text-sm">
            {nav.map(([h, t]) => <a key={h} href={h} className="hover:text-blue-200">{t}</a>)}
          </div>
          <button
            type="button"
            onClick={openContactsModal}
            className="hidden md:inline-flex items-center gap-2 bg-white text-blue-900 px-4 py-2 rounded-lg text-sm hover:bg-blue-50 cursor-pointer"
          >
            <Phone className="w-4 h-4" />Связаться
          </button>
          <button type="button" className="lg:hidden p-2" onClick={() => setMenu(!menu)} aria-label="Меню"><Menu className="w-6 h-6" /></button>
        </div>
        {menu && (
          <div className="lg:hidden border-t border-white/10 px-4 pb-4 flex flex-col gap-3 text-base">
            {nav.map(([h, t]) => <a key={h} href={h} onClick={() => setMenu(false)} className="py-1">{t}</a>)}
            <button
              type="button"
              onClick={() => { setMenu(false); openContactsModal(); }}
              className="py-1 inline-flex items-center gap-2 text-left cursor-pointer"
            >
              <Phone className="w-4 h-4" />Показать контакты
            </button>
          </div>
        )}
      </nav>

      {/* Главный экран */}
      <header id="top" className="relative min-h-[640px] pt-16 flex items-center overflow-hidden">
        <picture className="absolute inset-0">
          <source media="(max-width: 800px)" srcSet="/images/hero_s.webp" />
          <img src="/images/hero.webp" alt="" fetchPriority="high" className="w-full h-full object-cover" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/90 to-blue-800/80" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 md:py-16 text-white text-center">
          <img src="/images/logo.webp" alt={company.name} width="480" height="287" className="h-28 sm:h-36 w-auto mx-auto mb-6" />
          <div className="inline-flex items-center gap-2 mb-5 bg-white/15 border border-white/25 text-blue-100 text-xs sm:text-sm px-4 py-1.5 rounded-full">
            <Compass className="w-4 h-4 shrink-0" />
            <span>Полный цикл: ПИР → СМР → ИД и ввод в эксплуатацию</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl mb-4 leading-tight">
            Проектирование (ПИР) инженерных систем
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-6 max-w-4xl mx-auto">
            Наружные и внутренние инженерные сети — стадии П и РД по ПП № 87, прохождение экспертизы, авторский надзор и реализация под ключ
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-9 max-w-4xl mx-auto">
            {heroBadges.map((b) => (
              <a
                key={b}
                href="#pir"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm px-3.5 py-1.5 rounded-lg transition-colors"
              >
                {b}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={openContactsModal}
              className="bg-white text-blue-900 px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg hover:bg-blue-50 shadow-lg inline-flex items-center gap-2 cursor-pointer font-medium"
            >
              <Phone className="w-5 h-5" />Связаться с нами
            </button>
            <a href="#pir" className="border-2 border-white text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg hover:bg-white/10 inline-flex items-center gap-2">
              Разделы ПИР <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#projects" className="border border-white/50 text-blue-100 px-6 sm:px-7 py-3.5 sm:py-4 rounded-lg hover:bg-white/10">
              Наши проекты
            </a>
          </div>
        </div>
      </header>

      {/* ПИР инженерных систем */}
      <section id="pir" className="py-16 md:py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-4 bg-blue-100 text-blue-800 px-5 py-2 rounded-full text-sm font-medium">
              <Ruler className="w-4 h-4" /><span>Ключевое направление — ПИР</span>
            </div>
          </div>
          <SectionTitle
            title="Проектирование наружных и внутренних инженерных систем"
            subtitle="Разрабатываем проектную (П) и рабочую документацию (РД) по ПП № 87, сопровождаем экспертизу и согласования, ведём авторский надзор"
          />

          {/* Этапы ПИР -> СМР -> ИД */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 md:mb-12">
            {pirStages.map((st) => (
              <div key={st.step} className="bg-slate-50 border border-slate-200/80 rounded-xl p-5">
                <span className="inline-block text-xs font-semibold tracking-wider text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md mb-3">
                  ЭТАП {st.step}
                </span>
                <h3 className="text-lg text-slate-900 mb-1.5">{st.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Направления ПИР */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pirDirections.map((d) => (
              <article key={d.code} className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    {icons[d.icon]}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-blue-800 bg-blue-100 px-3 py-1 rounded-full">
                    {d.code}
                  </span>
                </div>
                <h3 className="text-xl text-slate-900 mb-1 leading-snug">{d.title}</h3>
                <p className="text-xs uppercase tracking-wide text-slate-500 mb-4">{d.scope}</p>
                <ul className="space-y-2.5 flex-1">
                  {d.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Карточка комплексного цикла */}
            <article className="bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide bg-white/15 px-3 py-1 rounded-full mb-4">
                  <ClipboardCheck className="w-4 h-4" /><span>Комплексный подход</span>
                </div>
                <h3 className="text-2xl mb-3 leading-snug">ПИР и реализация под ключ</h3>
                <p className="text-blue-100 text-sm leading-relaxed mb-5">
                  Проектируем так, чтобы объект можно было построить и сдать без переделок. Берём на себя либо отдельные разделы ПИР, либо весь цикл — от обследования и проекта до СМР, пусконаладки и сдачи ИД.
                </p>
              </div>
              <button
                type="button"
                onClick={openContactsModal}
                className="w-full bg-white text-blue-900 px-5 py-3.5 rounded-xl hover:bg-blue-50 font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Phone className="w-4 h-4" />Обсудить задачу по ПИР
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* О компании */}
      <section id="about" className="py-16 md:py-20 px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="О компании" />
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
              {about.map((t) => <p key={t}>{t}</p>)}
              <div className="flex items-start gap-3 text-slate-700 pt-4">
                <Users className="w-6 h-6 mt-1 text-blue-600 flex-shrink-0" />
                <div className="text-base">
                  <p className="mb-1"><strong>Директор:</strong> {company.director}</p>
                  <p className="text-sm text-slate-500">ИНН/КПП: {company.inn}/{company.kpp}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-slate-100">
              <h3 className="text-2xl mb-6 text-blue-900 flex items-center gap-3"><Award className="w-8 h-8 text-blue-600" />Сильные стороны</h3>
              <ul className="space-y-3">
                {strengths.map((s) => (
                  <li key={s} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" /><span className="text-slate-700">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Реализация под ключ: СМР, ПНР и ИД */}
      <section id="services" className="py-16 md:py-20 px-6 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="СМР, пусконаладка и ИД"
            dark
            subtitle="Реализуем собственные и сторонние проекты под ключ — от ПИР и поставки оборудования до монтажа и сдачи исполнительной документации"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div key={s.title} className="bg-white/10 rounded-xl p-5 border border-white/20 hover:bg-white/20 transition-colors">
                <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">{icons[s.icon]}</div>
                <h3 className="text-lg mb-2 leading-snug">{s.title}</h3>
                <p className="text-blue-100 text-sm">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Проекты 2023–2026 */}
      <section id="projects" className="py-16 md:py-20 px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Проекты 2023–2026" subtitle="Выполненные проектные и строительно-монтажные работы" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {recentProjects.filter((p) => p.photos?.length).map((p) => <ProjectCard key={p.title} p={p} onOpen={open} />)}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-6 md:mt-8">
            {recentProjects.filter((p) => !p.photos?.length).map((p) => <ProjectCard key={p.title} p={p} onOpen={open} />)}
          </div>
        </div>
      </section>

      {/* Энергетика и теплоснабжение */}
      <section id="energy" className="py-16 md:py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-4 bg-orange-100 text-orange-700 px-5 py-2 rounded-full">
              <Flame className="w-5 h-5" /><span>Направление «Арсенал Тепло»</span>
            </div>
          </div>
          <SectionTitle title="Энергетика, котельные и теплоснабжение" accent="orange" subtitle="ПИР и строительство энергоцентров, котельных, газовых, тепловых и паровых сетей — от обследования до ввода в эксплуатацию" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {energyCapabilities.map((c) => (
              <div key={c.title} className="bg-white rounded-xl p-5 shadow-lg border border-slate-100">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4">{icons[c.icon]}</div>
                <h3 className="text-lg mb-2 text-slate-800 leading-snug">{c.title}</h3>
                <p className="text-slate-600 text-sm">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Реализованные энергопроекты" dark accent="orange" subtitle="Энергоцентры, котельные и ЦТП, 2017–2024" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[...energyProjects.filter((p) => p.photos?.length), ...energyProjects.filter((p) => !p.photos?.length)].map((p) => <ProjectCard key={p.title} p={p} onOpen={open} dark />)}
          </div>
          <h3 className="text-2xl mt-14 mb-6 text-center">Другие объекты</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {earlierProjects.map((p) => <ProjectCard key={p.title} p={p} onOpen={open} dark />)}
          </div>
        </div>
      </section>

      {/* Галерея */}
      <section id="gallery" className="py-16 md:py-20 px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Наши объекты" subtitle="Подстанции, энергоустановки, щиты, насосные и котельные, на которых мы работали" />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3">
            {galleryShots.map((g, i) => (
              <button key={g.src} type="button" onClick={() => open(galleryShots, i)} className="group relative aspect-square overflow-hidden rounded-lg cursor-zoom-in" aria-label={`Открыть фото: ${g.alt}`}>
                <img src={`${g.src}_s.webp`} alt={g.alt} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent text-white text-xs md:text-sm text-left p-2 pt-6">{g.alt}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Контакты */}
      <section id="contacts" className="py-16 md:py-20 px-6 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Свяжитесь с нами" dark subtitle="Рассмотрим ТЗ или объект и подготовим предложение на ПИР или реализацию под ключ" />
          {contactsVisible ? (
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-2xl p-8 border border-white/20 text-center">
                <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"><Phone className="w-7 h-7" /></div>
                <p className="text-blue-200 text-sm mb-2">Телефон</p>
                <a href={company.phoneHref} className="text-xl hover:text-blue-200">{company.phone}</a>
              </div>
              <div className="bg-white/10 rounded-2xl p-8 border border-white/20 text-center">
                <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"><Mail className="w-7 h-7" /></div>
                <p className="text-blue-200 text-sm mb-2">E-mail</p>
                <a href={`mailto:${company.email}`} className="text-xl hover:text-blue-200 break-all">{company.email}</a>
              </div>
              <div className="bg-white/10 rounded-2xl p-8 border border-white/20 text-center">
                <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"><MapPin className="w-7 h-7" /></div>
                <p className="text-blue-200 text-sm mb-2">Адрес</p>
                <p className="text-lg leading-relaxed">{company.postalCode}, {company.address}</p>
              </div>
            </div>
          ) : (
            <div className="bg-white/10 rounded-2xl p-8 md:p-10 border border-white/20 text-center max-w-xl mx-auto">
              <div className="flex justify-center gap-4 mb-6">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center"><Phone className="w-6 h-6" /></div>
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center"><Mail className="w-6 h-6" /></div>
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center"><MapPin className="w-6 h-6" /></div>
              </div>
              <p className="text-blue-100 text-base md:text-lg mb-6">Телефон, электронная почта и адрес офиса</p>
              <button
                type="button"
                onClick={revealContacts}
                className="bg-white text-blue-900 px-8 py-4 rounded-lg hover:bg-blue-50 shadow-lg inline-flex items-center gap-2 font-medium cursor-pointer"
              >
                <Phone className="w-5 h-5" />Показать контакты
              </button>
            </div>
          )}
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-10 px-6 pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 text-sm text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-3">
            <img src="/images/logo.webp" alt={company.name} width="480" height="287" loading="lazy" className="h-20 w-auto" />
            <p>{company.name} · ИНН {company.inn} · КПП {company.kpp} · ОГРН {company.ogrn}</p>
            {contactsVisible && <p>Юридический адрес: {company.postalCode}, {company.address}</p>}
          </div>
          <div className="space-y-2 md:text-right">
            {contactsVisible ? (
              <>
                <p><a href={company.phoneHref} className="hover:text-white">{company.phone}</a></p>
                <p><a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a></p>
              </>
            ) : (
              <p>
                <button
                  type="button"
                  onClick={openContactsModal}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" />Показать контакты
                </button>
              </p>
            )}
            <p>г. Кстово, Нижегородская область</p>
            <p><a href="/privacy/" className="underline hover:text-white">Политика конфиденциальности</a></p>
          </div>
        </div>
        <p className="border-t border-slate-800 mt-8 pt-6 text-center text-sm">© {company.year} {company.name}. Все права защищены.</p>
      </footer>

      {lb && <Lightbox shots={lb.shots} index={lb.index} onClose={() => setLb(null)} setIndex={(i) => setLb({ ...lb, index: i })} />}
      {contactsModalOpen && <ContactsModal onClose={() => setContactsModalOpen(false)} />}
      <CookieNotice />
    </div>
  );
}
