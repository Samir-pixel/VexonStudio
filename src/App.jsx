import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Terminal, Menu, X, Check, Globe, Layers, Zap, Shield, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// MAGNETIC BUTTON COMPONENT
const MagneticButton = ({ children, className = '', onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`magnetic-btn relative px-6 py-3 rounded-[3rem] font-sans font-bold text-sm tracking-widest uppercase overflow-hidden hover-lift ${className}`}
        >
            <span className="hover-bg theme-accent bg-accent"></span>
            <span className="content flex items-center justify-center gap-2 mix-blend-difference text-primary">
                {children}
            </span>
        </button>
    );
};

// CONTACT MODAL
const ContactModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-primary w-full max-w-lg rounded-[2rem] p-8 md:p-12 shadow-2xl border border-dark/10">
                <button onClick={onClose} className="absolute top-6 right-6 text-dark/50 hover:text-dark transition-colors">
                    <X size={24} />
                </button>
                <div className="font-sans font-bold text-3xl mb-2 text-dark uppercase tracking-tighter">Оставьте заявку</div>
                <div className="font-mono text-xs text-dark/60 mb-8 uppercase">Инициализация защищенного канала</div>
                <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
                    <input type="text" placeholder="Имя / Позывной" className="bg-transparent border-b border-dark/20 py-3 font-sans font-medium text-sm focus:outline-none focus:border-accent text-dark placeholder:text-dark/40 transition-colors" />
                    <input type="email" placeholder="Email для связи" className="bg-transparent border-b border-dark/20 py-3 font-sans font-medium text-sm focus:outline-none focus:border-accent text-dark placeholder:text-dark/40 transition-colors" />
                    <textarea placeholder="Опишите задачу..." className="bg-transparent border-b border-dark/20 py-3 font-sans font-medium text-sm focus:outline-none focus:border-accent text-dark placeholder:text-dark/40 min-h-[100px] resize-none transition-colors"></textarea>
                    <MagneticButton className="bg-accent text-white mt-4 pointer-events-auto w-full" onClick={onClose}>
                        Отправить данные <ArrowRight size={16} />
                    </MagneticButton>
                </form>
            </div>
        </div>
    );
};

// NAVBAR - "The Floating Island"
const Navbar = ({ onOpenModal }) => {
    const navRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                start: 'top -50',
                end: 99999,
                toggleClass: { className: 'nav-scrolled', targets: navRef.current }
            });
        }, navRef);
        return () => ctx.revert();
    }, []);

    return (
        <nav
            ref={navRef}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-4 rounded-[3rem] w-[90%] max-w-6xl transition-all duration-500 bg-transparent border border-transparent [&.nav-scrolled]:bg-background/80 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:border-dark/10"
        >
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="font-sans font-bold text-xl tracking-tighter uppercase text-primary [&.nav-scrolled]:text-dark mix-blend-difference transition-colors cursor-pointer text-left focus:outline-none"
            >
                Vexon Studio
            </button>
            <div className="hidden md:flex items-center gap-8 font-mono text-xs text-primary [&.nav-scrolled]:text-dark mix-blend-difference">
                <a href="#features" className="hover:text-accent font-bold transition-colors">Функции</a>
                <a href="#cases" className="hover:text-accent font-bold transition-colors">Кейсы</a>
                <a href="#philosophy" className="hover:text-accent font-bold transition-colors">Манифест</a>
                <a href="#protocol" className="hover:text-accent font-bold transition-colors">Протокол</a>
            </div>
            <button onClick={onOpenModal}>
                <MagneticButton className="pointer-events-none">Оставить заявку</MagneticButton>
            </button>
        </nav>
    );
};

// HERO SECTION - "The Opening Shot"
const Hero = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-text', {
                y: 40,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.2
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-[100dvh] flex flex-col justify-end p-6 md:p-12 lg:p-24 overflow-hidden bg-dark">
            {/* Brutalist image via Unsplash */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2670&auto=format&fit=crop)' }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent"></div>

            <div className="relative z-10 max-w-5xl">
                <div className="font-mono text-accent text-sm mb-6 hero-text uppercase tracking-widest flex items-center gap-2">
                    <Terminal size={14} /> Сигнал обнаружен
                </div>
                <h1 className="flex flex-col mb-10 text-primary">
                    <span className="font-sans font-bold text-5xl md:text-7xl lg:text-8xl tracking-tighter uppercase hero-text leading-none">
                        Проектируем
                    </span>
                    <span className="font-serif italic font-bold text-7xl md:text-9xl lg:text-[12rem] text-accent hero-text leading-[0.8] mt-2">
                        Системы.
                    </span>
                </h1>
                {/* Hero CTA removed as requested */}
            </div>
        </section >
    );
};

// FEATURES - "Interactive Functional Artifacts"
// Card 1: Diagnostic Shuffler (Качество)
const DiagnosticShufflerCard = () => {
    const [cards, setCards] = useState(["Архитектура кода", "Отказоустойчивость", "Высокие нагрузки"]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newCards = [...prev];
                const last = newCards.pop();
                newCards.unshift(last);
                return newCards;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-background border border-dark/10 p-8 rounded-[2rem] shadow-xl relative overflow-hidden h-80 flex flex-col hover-lift">
            <div className="font-sans font-bold text-2xl mb-2 text-dark">Качество</div>
            <div className="font-mono text-xs text-dark/60 mb-8 uppercase">Диагностический модуль</div>

            <div className="relative flex-1 mt-4">
                {cards.map((text, i) => (
                    <div
                        key={text}
                        className={`absolute w-full p-4 rounded-xl border border-dark/5 bg-primary font-mono text-sm transition-all duration-1000 flex items-center gap-3`}
                        style={{
                            top: `${i * 20}px`,
                            scale: 1 - i * 0.05,
                            opacity: 1 - i * 0.2,
                            zIndex: 10 - i,
                            transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                        }}
                    >
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        {text}
                    </div>
                ))}
            </div>
        </div>
    );
};

// Card 2: Telemetry Typewriter (Дизайн)
const TelemetryTypewriterCard = () => {
    const text = "> Эстетика, продиктованная функцией. \n> Каждый пиксель имеет значение.\n> Индустриальная точность интерфейсов.";
    const [displayed, setDisplayed] = useState('');

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setDisplayed(text.substring(0, i));
            i++;
            if (i > text.length) {
                setTimeout(() => { i = 0; }, 2000);
            }
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-dark border border-dark/10 p-8 rounded-[2rem] shadow-xl relative overflow-hidden h-80 flex flex-col hover-lift text-primary">
            <div className="flex justify-between items-center mb-2">
                <div className="font-sans font-bold text-2xl">Дизайн</div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-accent">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                    LIVE FEED
                </div>
            </div>
            <div className="font-mono text-xs text-primary/40 mb-8 uppercase">Поток телеметрии</div>

            <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap flex-1 text-primary/80">
                {displayed}<span className="inline-block w-2 h-4 bg-accent animate-pulse align-middle ml-1"></span>
            </div>
        </div>
    );
};

// Card 3: Cursor Protocol Scheduler (Приятно пользоваться)
const CursorProtocolCard = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            tl.set('.cursor-svg', { x: 20, y: 150, opacity: 0, scale: 1.5 })
                .to('.cursor-svg', { opacity: 1, duration: 0.3 })
                .to('.cursor-svg', { x: 120, y: 50, duration: 1, ease: 'power2.inOut' })
                .to('.cursor-svg', { scale: 1.2, duration: 0.1 })
                .to('.cell-target', { backgroundColor: '#E63B2E', color: '#fff', duration: 0.1 })
                .to('.cursor-svg', { scale: 1.5, duration: 0.1 })
                .to('.cursor-svg', { x: 220, y: 120, duration: 0.8, ease: 'power2.inOut', delay: 0.5 })
                .to('.cursor-svg', { scale: 1.2, duration: 0.1 })
                .to('.btn-target', { scale: 0.95, duration: 0.1 })
                .to('.btn-target', { scale: 1, duration: 0.1 })
                .to('.cursor-svg', { opacity: 0, duration: 0.3, delay: 0.5 })
                .set('.cell-target', { backgroundColor: 'transparent', color: 'inherit', delay: 0.5 });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="bg-background border border-dark/10 p-8 rounded-[2rem] shadow-xl relative overflow-hidden h-80 flex flex-col hover-lift">
            <div className="font-sans font-bold text-2xl mb-2 text-dark">UX / UI</div>
            <div className="font-mono text-xs text-dark/60 mb-6 uppercase">Протокол взаимодействия</div>

            <div className="grid grid-cols-7 gap-1 flex-1 relative z-0">
                {['П', 'В', 'С', 'Ч', 'П', 'С', 'В'].map((d, i) => (
                    <div key={i} className="font-mono text-[10px] text-center text-dark/40">{d}</div>
                ))}
                {Array.from({ length: 14 }).map((_, i) => (
                    <div
                        key={i}
                        className={`h-8 border border-dark/10 rounded-md flex items-center justify-center font-mono text-xs ${i === 9 ? 'cell-target' : ''}`}
                    >
                        {i + 1}
                    </div>
                ))}
                <svg className="cursor-svg absolute z-20 top-0 left-0 w-6 h-6 drop-shadow-md text-dark pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 2v20l5.5-5.5H18L4 2z" />
                </svg>
            </div>
            <div className="mt-4 flex justify-end">
                <button className="btn-target bg-dark text-primary font-sans text-xs px-4 py-2 rounded-xl">Синхронизировать</button>
            </div>
        </div>
    );
};

const Features = () => {
    return (
        <section id="features" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-16">
                <h2 className="font-sans font-bold text-4xl md:text-5xl uppercase tracking-tight text-dark">Операционные модули</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <DiagnosticShufflerCard />
                <TelemetryTypewriterCard />
                <CursorProtocolCard />
            </div>
        </section>
    );
};

// CASES - "Deployed Systems"
const Cases = () => {
    const cases = [
        {
            client: "Газпром Нефть",
            type: "Система Предиктивной Аналитики",
            description: "Разработка модуля для предсказания износа бурового оборудования на базе ML. Снижение простоев на 14%.",
            tech: "Python / React / PostgreSQL",
            year: "2025"
        },
        {
            client: "Тинькофф (Т-Банк)",
            type: "Внутренняя CRM & SLA Контроль",
            description: "Единое окно обработки обращений VIP-клиентов с жесткими таймингами SLA и маршрутизацией через Kafka.",
            tech: "Go / Vue.js / ClickHouse",
            year: "2024"
        },
        {
            client: "Северсталь",
            type: "ERP: Управление Логистикой",
            description: "Интеграция IoT-датчиков с логистическим ядром предприятия для трекинга вагонов в реальном времени.",
            tech: "Node.js / React / Redis",
            year: "2025"
        },
        {
            client: "X5 Group",
            type: "Highload WMS-система",
            description: "Система управления распределительным центром с поддержкой до 50 000 RPS. Оптимизация сборки заказов.",
            tech: "Java / React / Kubernetes",
            year: "2023"
        }
    ];

    return (
        <section id="cases" className="py-24 px-6 md:px-12 bg-background border-t border-dark/10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
                    <div>
                        <div className="font-mono text-xs uppercase tracking-widest text-dark/50 mb-2">Архивированные системы</div>
                        <h2 className="font-sans font-bold text-4xl md:text-5xl uppercase tracking-tight text-dark">Внедренные <br />Решения</h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {cases.map((c, idx) => (
                        <div key={idx} className="group relative border border-dark/20 rounded-[2rem] p-8 hover:bg-dark hover:text-primary transition-all duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="font-sans font-bold text-xl md:text-2xl tracking-tight text-dark group-hover:text-primary transition-colors">
                                    {c.client}
                                </div>
                                <div className="font-mono text-xs bg-dark/5 text-dark group-hover:bg-primary/10 group-hover:text-primary px-3 py-1 rounded-full transition-colors">
                                    {c.year}
                                </div>
                            </div>

                            <h3 className="font-sans font-bold text-lg text-accent mb-4">{c.type}</h3>
                            <p className="font-sans text-sm md:text-base text-dark/70 group-hover:text-primary/70 mb-8 transition-colors">
                                {c.description}
                            </p>

                            <div className="mt-auto border-t border-dark/10 group-hover:border-primary/10 pt-4 flex items-center justify-between transition-colors">
                                <div className="font-mono text-[10px] uppercase text-dark/40 group-hover:text-primary/40 tracking-wider">
                                    Стек: {c.tech}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// PHILOSOPHY - "The Manifesto"
const Philosophy = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.philo-line', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 60%',
                },
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out'
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="philosophy" className="relative w-full py-32 px-6 md:px-12 overflow-hidden bg-dark">
            {/* Parallax Background */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=2670&auto=format&fit=crop)' }}
            ></div>

            <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-12">
                <p className="philo-line font-sans font-medium text-lg md:text-2xl text-primary/60 max-w-2xl tracking-tight">
                    Большинство студий фокусируется на: поверхностной эстетике и шаблонных решениях.
                </p>
                <p className="philo-line font-serif italic font-bold text-4xl md:text-6xl lg:text-7xl text-primary leading-[1.1]">
                    Мы фокусируемся на: <span className="text-accent underline decoration-accent/40 underline-offset-[12px]">безошибочной архитектуре</span> и сырой эффективности интерфейсов.
                </p>
            </div>
        </section>
    );
};

// PROTOCOL - "Sticky Stacking Archive"
const ProtocolCard = ({ step, title, desc, icon: Icon, index }) => {
    return (
        <div className="protocol-card sticky top-24 h-[60vh] min-h-[400px] w-full bg-primary border border-dark/10 rounded-[3rem] p-8 md:p-16 flex flex-col shadow-2xl origin-top mb-12" style={{ zIndex: index }}>
            <div className="font-mono text-accent text-lg md:text-2xl mb-8 flex items-center justify-between">
                <span>[{step}]</span>
                <Icon size={32} className="text-dark/20" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-sans font-bold text-4xl md:text-6xl uppercase tracking-tighter text-dark mb-6">{title}</h3>
                <p className="font-sans text-lg md:text-xl text-dark/70 max-w-xl">{desc}</p>
            </div>
        </div>
    );
};

const Protocol = () => {
    const wrapperRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');

            cards.forEach((card, i) => {
                if (i === cards.length - 1) return;

                ScrollTrigger.create({
                    trigger: card,
                    start: 'top 24px',
                    endTrigger: cards[cards.length - 1],
                    end: 'top 24px',
                    pin: true,
                    pinSpacing: false,
                });

                gsap.to(card, {
                    scale: 0.9 - (cards.length - i) * 0.02,
                    opacity: 0.3,
                    filter: 'blur(10px)',
                    scrollTrigger: {
                        trigger: cards[i + 1],
                        start: 'top 80%',
                        end: 'top 24px',
                        scrub: true,
                    }
                });
            });
        }, wrapperRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="protocol" className="py-32 px-6 md:px-12 bg-background flex justify-center">
            <div className="w-full max-w-5xl" ref={wrapperRef}>
                <div className="mb-24 font-mono text-xs uppercase tracking-widest text-dark/50 text-center">Процесс интеграции</div>
                <ProtocolCard
                    step="01" index={1}
                    title="Синхронизация"
                    desc="Глубокий анализ бизнес-процессов. Формирование архитектурного плана системного уровня."
                    icon={Layers}
                />
                <ProtocolCard
                    step="02" index={2}
                    title="Сборка"
                    desc="Пиксель-перфектная разработка. Чистый код без лишних зависимостей. Строгий контроль качества."
                    icon={Zap}
                />
                <ProtocolCard
                    step="03" index={3}
                    title="Деплой"
                    desc="Развертывание на боевых серверах. Тонкая настройка конфигураций."
                    icon={Globe}
                />
                <ProtocolCard
                    step="04" index={4}
                    title="Тестирование"
                    desc="Автоматизированное и ручное QA. Нагрузочное тестирование для гарантии отказоустойчивости."
                    icon={Shield}
                />
                <ProtocolCard
                    step="05" index={5}
                    title="Сопровождение"
                    desc="Непрерывный мониторинг телеметрии, обновления безопасности и масштабирование."
                    icon={Activity}
                />
            </div>
        </section>
    );
};

// FOOTER / CTA
const Footer = ({ onOpenModal }) => {
    return (
        <footer id="contact" className="bg-dark pt-32 pb-12 px-6 md:px-12 rounded-t-[4rem] text-primary mt-12">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center mb-24">
                <h2 className="font-serif italic font-bold text-6xl md:text-8xl lg:text-[10rem] text-primary leading-none mb-12">
                    Готовы?
                </h2>
                <div className="font-sans text-xl text-primary/70 mb-12 max-w-2xl">
                    Оставьте заявку на техническую консультацию. Мы изучим вашу задачу и предложим индустриально точное решение.
                </div>
                <button onClick={onOpenModal}>
                    <MagneticButton className="bg-accent text-white scale-125 pointer-events-none">
                        Присоединяйтесь к нам <ArrowRight size={18} />
                    </MagneticButton>
                </button>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-primary/10 pt-12">
                <div className="md:col-span-2">
                    <div className="font-sans font-bold text-3xl tracking-tighter uppercase mb-4 text-primary">
                        Vexon Studio
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-primary/60">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        СИСТЕМА АКТИВНА
                    </div>
                </div>
                <div className="flex flex-col gap-4 font-mono text-sm text-primary/60">
                    <span className="text-primary font-sans font-bold uppercase tracking-wider mb-2">Навигация</span>
                    <a href="#features" className="hover:text-accent transition-colors">Функции</a>
                    <a href="#philosophy" className="hover:text-accent transition-colors">Манифест</a>
                    <a href="#protocol" className="hover:text-accent transition-colors">Протокол</a>
                </div>
                <div className="flex flex-col gap-4 font-mono text-sm text-primary/60">
                    <span className="text-primary font-sans font-bold uppercase tracking-wider mb-2">Связь</span>
                    <a href="https://t.me/vexon_studio" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Telegram</a>
                    <a href="https://wa.me/79000000000" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">WhatsApp</a>
                    <a href="mailto:contact@vexon.studio" className="hover:text-accent transition-colors">contact@vexon.studio</a>
                    <span className="mt-8">© 2026 Vexon Studio</span>
                </div>
            </div>
        </footer>
    );
};

const App = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background text-dark font-sans selection:bg-accent selection:text-white relative">
            <Navbar onOpenModal={() => setIsModalOpen(true)} />
            <Hero />
            <Features />
            <Cases />
            <Philosophy />
            <Protocol />
            <Footer onOpenModal={() => setIsModalOpen(true)} />
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default App;
