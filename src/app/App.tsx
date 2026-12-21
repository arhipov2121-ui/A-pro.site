import {
  Phone, Mail, MapPin, X, ChevronLeft, ChevronRight, Menu, ArrowRight, ArrowLeft,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  company,
  mainSections,
  about,
  pirStages,
  pirDirections,
  pirProjects,
  smrCapabilities,
  smrProjects,
  supplyCapabilities,
  supplyFormats,
  supplyProjects,
  supplyGallery,
  pnrCapabilities,
  pnrProjects,
  gallery,
  type SectionId,
  type Capability,
  type ProjectItem,
} from './data';

type Route = 'home' | SectionId;
type Shot = { src: string; alt: string };

const BASE = import.meta.env.BASE_URL || './';
const asset = (p: string) => `${BASE}${p.replace(/^\//, '')}`;

function parseRoute(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '').split(/[?#]/)[0].toLowerCase();
  if (clean === 'pir' || clean === 'smr' || clean === 'supply' || clean === 'pnr') {
    return clean;
  }
  return 'home';
}

function trackShowContacts() {
  (window as unknown as { ym?: (id: number, action: string, goal: string) => void }).ym?.(
    110550740,
    'reachGoal',
    'show_contacts',
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 border-b border-slate-200 pb-4">
      <h2 className="text-2xl md:text-3xl font-medium text-slate-900 tracking-tight inline-block border-b-2 border-blue-950 pb-1 -mb-[17px]">
        {title}
      </h2>
      {subtitle && <p className="text-slate-600 text-sm md:text-base mt-5 max-w-3xl leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function CapabilitiesGrid({ items }: { items: Capability[] }) {
  return (
    <div className={items.length === 4 ? "grid md:grid-cols-2 gap-x-8 gap-y-8" : "grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8"}>
      {items.map((cap) => (
        <div key={cap.title} className="border-t border-slate-200 pt-5">
          {cap.code && (
            <p className="text-xs uppercase tracking-wider text-slate-500 mb-1.5 font-medium">{cap.code}</p>
          )}
          <h3 className="text-lg font-medium text-slate-900 mb-3 leading-snug">{cap.title}</h3>
          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
            {cap.items.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <span className="text-slate-400 select-none">—</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ p, onOpen }: { p: ProjectItem; onOpen: (shots: Shot[], i: number) => void }) {
  const photos = p.photos ?? [];
  return (
    <article className="border border-slate-200 rounded-lg bg-white overflow-hidden flex flex-col">
      {photos.length > 0 && (
        <div className={`grid gap-0.5 bg-slate-100 ${photos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {photos.slice(0, 4).map((ph, i) => (
            <button
              key={ph.src}
              type="button"
              onClick={() => onOpen(photos, i)}
              className={`relative overflow-hidden ${photos.length === 1 ? 'h-48' : photos.length === 2 ? 'h-40' : 'h-32'} cursor-zoom-in text-left`}
              aria-label={`Открыть фото: ${ph.alt}`}
            >
              <img
                src={asset(`${ph.src}_s.webp`)}
                alt={ph.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:opacity-95 transition-opacity"
              />
            </button>
          ))}
        </div>
      )}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mb-2">
          <span className="font-medium text-slate-700">{p.year}</span>
          <span>·</span>
          <span>{p.location}</span>
          {p.note && (
            <>
              <span>·</span>
              <span>{p.note}</span>
            </>
          )}
        </div>
        <h3 className="text-lg font-medium text-slate-900 mb-3 leading-snug">{p.title}</h3>
        <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
          {p.works.map((w) => (
            <li key={w} className="flex items-start gap-2.5">
              <span className="text-slate-400 select-none">—</span>
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Lightbox({
  shots,
  index,
  onClose,
  setIndex,
}: {
  shots: Shot[];
  index: number;
  onClose: () => void;
  setIndex: (i: number) => void;
}) {
  const n = shots.length;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((index + 1) % n);
      if (e.key === 'ArrowLeft') setIndex((index - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, n, onClose, setIndex]);

  const s = shots[index];
  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={s.alt}
    >
      <button
        type="button"
        className="absolute top-4 right-4 text-white p-2 cursor-pointer"
        onClick={onClose}
        aria-label="Закрыть"
      >
        <X className="w-7 h-7" />
      </button>
      {n > 1 && (
        <button
          type="button"
          className="absolute left-2 md:left-6 text-white p-2 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setIndex((index - 1 + n) % n);
          }}
          aria-label="Предыдущее фото"
        >
          <ChevronLeft className="w-9 h-9" />
        </button>
      )}
      <figure className="max-w-5xl max-h-full" onClick={(e) => e.stopPropagation()}>
        <img src={asset(`${s.src}.webp`)} alt={s.alt} className="max-h-[82vh] w-auto mx-auto rounded" />
        <figcaption className="text-center text-slate-300 mt-3 text-sm">
          {s.alt} · {index + 1} / {n}
        </figcaption>
      </figure>
      {n > 1 && (
        <button
          type="button"
          className="absolute right-2 md:right-6 text-white p-2 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setIndex((index + 1) % n);
          }}
          aria-label="Следующее фото"
        >
          <ChevronRight className="w-9 h-9" />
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
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Контактная информация"
    >
      <div
        className="bg-white text-slate-800 rounded-lg border border-slate-200 max-w-md w-full p-6 md:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>
        <h3 className="text-xl font-medium text-slate-900 pb-2 border-b border-slate-200 mb-1">Контакты</h3>
        <p className="text-xs text-slate-500 mb-6">{company.name}</p>

        <div className="space-y-4">
          <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
            <Phone className="w-4 h-4 text-blue-950 mt-1 shrink-0" />
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Телефон</p>
              <a
                href={company.phoneHref}
                className="text-base font-medium text-slate-900 border-b border-slate-300 hover:border-slate-900 pb-0.5 transition-colors"
              >
                {company.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
            <Mail className="w-4 h-4 text-blue-950 mt-1 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-slate-500 mb-0.5">E-mail</p>
              <a
                href={`mailto:${company.email}`}
                className="text-base font-medium text-slate-900 border-b border-slate-300 hover:border-slate-900 pb-0.5 transition-colors break-all"
              >
                {company.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <MapPin className="w-4 h-4 text-blue-950 mt-1 shrink-0" />
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Адрес</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {company.postalCode}, {company.address}
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-6 pt-4 border-t border-slate-100">
          ИНН {company.inn} · КПП {company.kpp} · ОГРН {company.ogrn}
        </p>
      </div>
    </div>
  );
}

function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      setShow(localStorage.getItem('cookie-ok') !== '1');
    } catch {
      setShow(true);
    }
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-3 md:p-4">
      <div className="max-w-4xl mx-auto bg-slate-900/95 text-slate-200 text-xs md:text-sm rounded-lg px-4 py-3 flex flex-col md:flex-row items-start md:items-center gap-3 border border-slate-800">
        <p className="flex-1 leading-relaxed">
          Сайт использует cookie и сервис Яндекс.Метрика для статистики посещений. Продолжая пользоваться сайтом, вы
          соглашаетесь с{' '}
          <a href={asset('privacy/')} className="border-b border-slate-400 hover:border-white text-white">
            политикой конфиденциальности
          </a>
          .
        </p>
        <button
          type="button"
          className="text-white border-b border-white/70 hover:border-white pb-0.5 text-sm cursor-pointer shrink-0"
          onClick={() => {
            try {
              localStorage.setItem('cookie-ok', '1');
            } catch {
              /* ignore */
            }
            setShow(false);
          }}
        >
          Понятно
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));
  const [lb, setLb] = useState<{ shots: Shot[]; index: number } | null>(null);
  const [menu, setMenu] = useState(false);
  const [contactsVisible, setContactsVisible] = useState(false);
  const [contactsModalOpen, setContactsModalOpen] = useState(false);
  const [contactsTracked, setContactsTracked] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      setMenu(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target: Route) => {
    const nextHash = target === 'home' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(target);
    setMenu(false);
  };

  const openLightbox = (shots: Shot[], index: number) => setLb({ shots, index });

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

  const scrollToContacts = () => {
    setMenu(false);
    const el = document.getElementById('contacts');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentSection = route === 'home' ? null : mainSections.find((s) => s.id === route) ?? null;

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Узнаваемая верхняя шапка */}
      <nav className="fixed top-0 inset-x-0 z-30 bg-blue-950/95 backdrop-blur text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
            className="flex items-center gap-3 shrink-0"
            aria-label={company.name}
          >
            <img src={asset('images/logo.webp')} alt="" width="68" height="40" className="h-9 w-auto" />
            <span className="hidden sm:inline text-base font-medium tracking-tight">{company.name}</span>
          </a>

          <div className="hidden lg:flex items-center gap-6 text-sm">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className={`pb-0.5 transition-colors border-b ${
                route === 'home'
                  ? 'border-white text-white'
                  : 'border-transparent text-slate-300 hover:text-white hover:border-white/40'
              }`}
            >
              Главная
            </a>
            {mainSections.map((s) => (
              <a
                key={s.id}
                href={`#/${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(s.id);
                }}
                className={`pb-0.5 transition-colors border-b ${
                  route === s.id
                    ? 'border-white text-white'
                    : 'border-transparent text-slate-300 hover:text-white hover:border-white/40'
                }`}
              >
                {s.shortTitle}
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToContacts}
              className="pb-0.5 text-slate-300 hover:text-white border-b border-transparent hover:border-white/40 transition-colors cursor-pointer"
            >
              Контакты
            </button>
          </div>

          <button
            type="button"
            onClick={openContactsModal}
            className="hidden md:inline-flex items-center gap-2 text-sm text-white border-b border-white/60 hover:border-white pb-0.5 transition-colors cursor-pointer shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span>Связаться</span>
          </button>

          <button
            type="button"
            className="lg:hidden p-2 cursor-pointer"
            onClick={() => setMenu(!menu)}
            aria-label="Меню"
          >
            {menu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menu && (
          <div className="lg:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-3 text-sm bg-blue-950">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className={`py-1 ${route === 'home' ? 'text-white font-medium' : 'text-slate-300'}`}
            >
              Главная
            </a>
            {mainSections.map((s) => (
              <a
                key={s.id}
                href={`#/${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(s.id);
                }}
                className={`py-1 ${route === s.id ? 'text-white font-medium' : 'text-slate-300'}`}
              >
                {s.title}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                openContactsModal();
              }}
              className="py-1 inline-flex items-center gap-2 text-left text-white cursor-pointer border-t border-white/10 pt-3 mt-1"
            >
              <Phone className="w-4 h-4" />
              <span>Показать контакты</span>
            </button>
          </div>
        )}
      </nav>

      {/* ГЛАВНАЯ СТРАНИЦА */}
      {route === 'home' && (
        <main className="flex-1">
          {/* Узнаваемый спокойный верхний блок */}
          <header className="relative pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden bg-blue-950 text-white">
            <picture className="absolute inset-0">
              <source media="(max-width: 800px)" srcSet={asset('images/hero_s.webp')} />
              <img src={asset('images/hero.webp')} alt="" fetchPriority="high" className="w-full h-full object-cover" />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/88 to-blue-900/80" />
            <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
              <div className="max-w-3xl">
                <p className="text-sm text-blue-200 tracking-wide mb-3">{company.slogan}</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-tight mb-5">
                  Инженерные системы: от проектирования до ввода в эксплуатацию
                </h1>
                <p className="text-base md:text-lg text-slate-200 leading-relaxed mb-8 max-w-2xl">
                  Наружные и внутренние инженерные сети — проектирование (ПИР), монтаж (СМР), поставка оборудования,
                  пусконаладочные работы, программирование АСУ ТП и техническая поддержка.
                </p>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm md:text-base">
                  <a
                    href="#directions"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('directions')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-white border-b border-white pb-1 hover:text-blue-200 hover:border-blue-200 transition-colors"
                  >
                    <span>Разделы работ</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={openContactsModal}
                    className="inline-flex items-center gap-2 text-slate-200 border-b border-white/40 pb-1 hover:text-white hover:border-white transition-colors cursor-pointer"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Показать контакты</span>
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* 4 равноправных раздела */}
          <section id="directions" className="py-14 md:py-20 px-4 md:px-6 bg-white">
            <div className="max-w-6xl mx-auto">
              <SectionHeading
                title="Направления работы"
                subtitle="Выберите раздел, чтобы посмотреть компетенции, состав работ и примеры выполненных объектов по конкретному направлению."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                {mainSections.map((sec) => (
                  <article
                    key={sec.id}
                    className="group border-b border-slate-200 pb-8 flex flex-col sm:flex-row gap-5 items-start"
                  >
                    <a
                      href={`#/${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(sec.id);
                      }}
                      className="w-full sm:w-40 md:w-44 h-44 sm:h-32 shrink-0 overflow-hidden rounded bg-slate-100 block"
                      aria-label={sec.title}
                    >
                      <img
                        src={asset(`${sec.image}_s.webp`)}
                        alt={sec.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                    <div className="flex-1 flex flex-col">
                      <h3 className="text-xl font-medium text-slate-900 mb-2 leading-snug">
                        <a
                          href={`#/${sec.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(sec.id);
                          }}
                          className="border-b border-transparent group-hover:border-slate-900 pb-0.5 transition-colors"
                        >
                          {sec.title}
                        </a>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{sec.summary}</p>
                      <div>
                        <a
                          href={`#/${sec.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(sec.id);
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-950 border-b border-blue-950/50 group-hover:border-blue-950 pb-0.5 transition-colors"
                        >
                          <span>{sec.linkLabel}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Коротко о компании */}
          <section className="py-12 md:py-16 px-4 md:px-6 bg-slate-50/70 border-t border-slate-200">
            <div className="max-w-6xl mx-auto">
              <SectionHeading title="О компании" />
              <div className="grid md:grid-cols-2 gap-8 text-sm md:text-base text-slate-700 leading-relaxed">
                {about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ПОДРАЗДЕЛЫ: ПИР / МОНТАЖ / ПОСТАВКА / ПНР */}
      {route !== 'home' && currentSection && (
        <main className="flex-1">
          {/* Заголовок подраздела */}
          <header className="pt-24 pb-10 px-4 md:px-6 bg-blue-950 text-white">
            <div className="max-w-6xl mx-auto">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('home');
                }}
                className="inline-flex items-center gap-1.5 text-sm text-blue-200 hover:text-white border-b border-blue-200/40 hover:border-white pb-0.5 mb-5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>На главную</span>
              </a>
              <h1 className="text-3xl md:text-4xl font-medium leading-tight mb-3">{currentSection.title}</h1>
              <p className="text-sm md:text-base text-slate-200 max-w-3xl leading-relaxed">{currentSection.summary}</p>
            </div>
          </header>

          {/* Переключение между 4 разделами */}
          <div className="border-b border-slate-200 bg-white sticky top-16 z-20">
            <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center gap-6 overflow-x-auto text-sm">
              {mainSections.map((s) => (
                <a
                  key={s.id}
                  href={`#/${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(s.id);
                  }}
                  className={`py-3.5 whitespace-nowrap border-b-2 transition-colors ${
                    route === s.id
                      ? 'border-blue-950 text-slate-950 font-medium'
                      : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {s.shortTitle}
                </a>
              ))}
            </div>
          </div>

          {/* 1. ПРОЕКТИРОВАНИЕ (ПИР) */}
          {route === 'pir' && (
            <>
              <section className="py-12 md:py-16 px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Разделы проектирования"
                    subtitle="Выполняем проектно-изыскательские работы (ПИР) наружных и внутренних инженерных систем — стадии П и РД по ПП № 87."
                  />
                  <CapabilitiesGrid items={pirDirections} />

                  <div className="mt-14 pt-10 border-t border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900 mb-6">Этапы выполнения ПИР</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {pirStages.map((st) => (
                        <div key={st.step} className="border-t border-slate-300 pt-4">
                          <p className="text-xs text-slate-500 font-medium mb-1">{st.step}</p>
                          <h4 className="text-base font-medium text-slate-900 mb-1.5">{st.title}</h4>
                          <p className="text-sm text-slate-600 leading-relaxed">{st.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className="py-12 md:py-16 px-4 md:px-6 bg-slate-50/70 border-t border-slate-200">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Опыт и примеры проектов по ПИР"
                    subtitle="Выполненные проекты по электроснабжению, котельным, энергоцентрам, теплоснабжению и автоматизации."
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    {pirProjects.map((p) => (
                      <ProjectCard key={p.title} p={p} onOpen={openLightbox} />
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* 2. МОНТАЖ (СМР) */}
          {route === 'smr' && (
            <>
              <section className="py-12 md:py-16 px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Направления строительно-монтажных работ"
                    subtitle="Реализуем собственные и сторонние проекты — от монтажа трансформаторных подстанций и сетей 0,4–20 кВ до комплексного инженерного оснащения зданий."
                  />
                  <CapabilitiesGrid items={smrCapabilities} />
                </div>
              </section>

              <section className="py-12 md:py-16 px-4 md:px-6 bg-slate-50/70 border-t border-slate-200">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Выполненные объекты СМР"
                    subtitle="Промышленные, энергетические, инфраструктурные и общественные объекты."
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    {smrProjects.map((p) => (
                      <ProjectCard key={p.title} p={p} onOpen={openLightbox} />
                    ))}
                  </div>
                </div>
              </section>

              <section className="py-12 md:py-16 px-4 md:px-6 border-t border-slate-200">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Фотографии с объектов"
                    subtitle="Подстанции, энергоустановки, кабельные трассы, насосные станции и котельные."
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {gallery.map((g, i) => (
                      <button
                        key={g.src}
                        type="button"
                        onClick={() => openLightbox(gallery, i)}
                        className="group text-left cursor-zoom-in"
                        aria-label={`Открыть фото: ${g.alt}`}
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded bg-slate-100">
                          <img
                            src={asset(`${g.src}_s.webp`)}
                            alt={g.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                          />
                        </div>
                        <p className="text-xs text-slate-600 mt-1.5 leading-snug">{g.alt}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* 3. ПОСТАВКА ОБОРУДОВАНИЯ */}
          {route === 'supply' && (
            <>
              <section className="py-12 md:py-16 px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Номенклатура поставок"
                    subtitle="Комплектуем объекты оборудованием собственного щитового производства и проверенных поставщиков."
                  />
                  <CapabilitiesGrid items={supplyCapabilities} />

                  <div className="mt-12 pt-8 border-t border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900 mb-4">Формат работы</h3>
                    <ul className="space-y-2.5 text-sm md:text-base text-slate-700 leading-relaxed max-w-4xl">
                      {supplyFormats.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="text-slate-400 select-none">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <section className="py-12 md:py-16 px-4 md:px-6 bg-slate-50/70 border-t border-slate-200">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Опыт и примеры поставок"
                    subtitle="Поставки оборудования в рамках комплексных проектов и отдельных договоров на сборку и комплектацию."
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    {supplyProjects.map((p) => (
                      <ProjectCard key={p.title} p={p} onOpen={openLightbox} />
                    ))}
                  </div>
                </div>
              </section>

              <section className="py-12 md:py-16 px-4 md:px-6 border-t border-slate-200">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading title="Примеры оборудования и щитовой продукции" />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {supplyGallery.map((g, i) => (
                      <button
                        key={g.src}
                        type="button"
                        onClick={() => openLightbox(supplyGallery, i)}
                        className="group text-left cursor-zoom-in"
                        aria-label={`Открыть фото: ${g.alt}`}
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded bg-slate-100">
                          <img
                            src={asset(`${g.src}_s.webp`)}
                            alt={g.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                          />
                        </div>
                        <p className="text-xs text-slate-600 mt-1.5 leading-snug">{g.alt}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* 4. ПУСКОНАЛАДОЧНЫЕ РАБОТЫ И ПРОГРАММИРОВАНИЕ */}
          {route === 'pnr' && (
            <>
              <section className="py-12 md:py-16 px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Пусконаладка, АСУ ТП, программирование и техподдержка"
                    subtitle="Выполняем ПНР электрооборудования и инженерных систем, программируем контроллеры ПЛК и SCADA, а также ведём техническую поддержку и обслуживание действующих ГПУ и энергообъектов."
                  />
                  <CapabilitiesGrid items={pnrCapabilities} />
                </div>
              </section>

              <section className="py-12 md:py-16 px-4 md:px-6 bg-slate-50/70 border-t border-slate-200">
                <div className="max-w-6xl mx-auto">
                  <SectionHeading
                    title="Опыт ПНР, автоматизации и технической поддержки"
                    subtitle="Примеры реализованных систем автоматизации, программирования ПЛК/SCADA, пусконаладочных работ и сопровождения действующих энергоустановок."
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    {pnrProjects.map((p) => (
                      <ProjectCard key={p.title} p={p} onOpen={openLightbox} />
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
      )}

      {/* Контакты (скрыты до клика, с целью show_contacts в Метрике) */}
      <section id="contacts" className="py-14 md:py-16 px-4 md:px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Контакты"
            subtitle="Рассмотрим техническое задание, спецификацию или объект и подготовим коммерческое предложение."
          />

          {contactsVisible ? (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="border-t border-slate-200 pt-4">
                <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">Телефон</p>
                <a
                  href={company.phoneHref}
                  className="text-lg font-medium text-slate-900 border-b border-slate-300 hover:border-slate-900 pb-0.5 transition-colors"
                >
                  {company.phone}
                </a>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">E-mail</p>
                <a
                  href={`mailto:${company.email}`}
                  className="text-lg font-medium text-slate-900 border-b border-slate-300 hover:border-slate-900 pb-0.5 transition-colors break-all"
                >
                  {company.email}
                </a>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">Адрес</p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {company.postalCode}, {company.address}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-200 rounded-lg p-6 bg-slate-50/50">
              <div>
                <p className="text-base font-medium text-slate-900 mb-1">Телефон, электронная почта и адрес</p>
                <p className="text-sm text-slate-600">{company.name} · {company.city}</p>
              </div>
              <button
                type="button"
                onClick={revealContacts}
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-950 border-b-2 border-blue-950 pb-1 hover:text-blue-800 hover:border-blue-800 transition-colors cursor-pointer self-start sm:self-center shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span>Показать контакты</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Подвал */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-4 md:px-6 pb-20 md:pb-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 text-sm">
          <div className="flex flex-col items-start gap-2.5">
            <img src={asset('images/logo.webp')} alt={company.name} width="480" height="287" loading="lazy" className="h-12 w-auto" />
            <p className="text-slate-300">{company.slogan}</p>
            <p className="text-xs text-slate-400">
              {company.name} · ИНН {company.inn} · КПП {company.kpp} · ОГРН {company.ogrn}
            </p>
          </div>
          <div className="space-y-2 md:text-right">
            {contactsVisible ? (
              <>
                <p>
                  <a href={company.phoneHref} className="text-slate-200 hover:text-white border-b border-slate-600 hover:border-white pb-0.5">
                    {company.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${company.email}`} className="text-slate-200 hover:text-white border-b border-slate-600 hover:border-white pb-0.5">
                    {company.email}
                  </a>
                </p>
              </>
            ) : (
              <p>
                <button
                  type="button"
                  onClick={openContactsModal}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-white border-b border-slate-500 hover:border-white pb-0.5 transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Показать контакты</span>
                </button>
              </p>
            )}
            <p className="text-xs">{company.city}</p>
            <p className="text-xs">
              <a href={asset('privacy/')} className="border-b border-slate-600 hover:border-white hover:text-white pb-0.5">
                Политика конфиденциальности
              </a>
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto border-t border-slate-800 mt-8 pt-5 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {company.year} {company.name}. Все права защищены.</span>
          <div className="flex flex-wrap gap-4">
            {mainSections.map((s) => (
              <a
                key={s.id}
                href={`#/${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(s.id);
                }}
                className="hover:text-slate-300"
              >
                {s.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {lb && (
        <Lightbox
          shots={lb.shots}
          index={lb.index}
          onClose={() => setLb(null)}
          setIndex={(i) => setLb({ ...lb, index: i })}
        />
      )}
      {contactsModalOpen && <ContactsModal onClose={() => setContactsModalOpen(false)} />}
      <CookieNotice />
    </div>
  );
}
