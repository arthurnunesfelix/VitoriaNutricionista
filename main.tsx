import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  motion,
  MotionConfig,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Plus,
  House,
  Video,
  MapPin,
} from "lucide-react";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./style.css";
import { profile as p } from "./config";
import { t } from "./copy";
const nav = [
  "Início",
  "Sobre mim",
  "Especialidades",
  "Como funciona",
  "Dúvidas",
];
const ids = ["inicio", "sobre", "especialidades", "consulta", "duvidas"];
const ok = /^55\d{10,11}$/.test(p.whatsapp);
function show(id: string) {
  (document.getElementById(id) as HTMLDialogElement).showModal();
}
function CTA({
  label,
  msg = t[367],
  kind = "",
}: {
  label: string;
  msg?: string;
  kind?: string;
}) {
  const props = {
    className: "btn " + kind,
    "aria-label": label,
    children:
      kind === "float" ? (
        <>
          <svg width="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M20.52 3.48A11.9 11.9 0 0 0 1.8 17.85L.1 24l6.3-1.65A11.9 11.9 0 0 0 20.52 3.48M12 21.8a9.8 9.8 0 0 1-5.3-1.6l-3.7 1 1-3.6A9.9 9.9 0 1 1 12 21.8M17.5 14.4c-.3-.15-1.76-.87-2.04-.97s-.47-.15-.67.15-.77.97-.94 1.17-.35.22-.65.07c-2.56-1.28-3.54-2.69-4.15-3.71-.31-.52.31-.49.89-1.62.1-.2.05-.37-.03-.52s-.67-1.62-.92-2.22c-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37s-1.04 1.02-1.04 2.49 1.07 2.89 1.22 3.09 2.1 3.2 5.09 4.49c1.9.82 2.64.89 3.59.75.58-.09 1.76-.72 2.01-1.42s.25-1.29.17-1.42-.27-.19-.57-.34" />
          </svg>
          <span>Vamos conversar?</span>
        </>
      ) : (
        <>
          {label}
          <ArrowUpRight size={17} />
        </>
      ),
  };
  return ok ? (
    <a
      {...props}
      href={"https://wa.me/" + p.whatsapp + "?text=" + encodeURIComponent(msg)}
      target="_blank"
      rel="noopener noreferrer"
    />
  ) : (
    <button {...props} onClick={() => show("agenda")} />
  );
}
function Logo() {
  return (
    <a className="logo" href="#inicio">
      {p.name}
      <i>.</i>
      <small>Nutricionista</small>
    </a>
  );
}
function Block({
  children,
  id,
  cls = "",
}: {
  children: React.ReactNode;
  id?: string;
  cls?: string;
}) {
  return (
    <section id={id} className={cls}>
      <motion.div
        className="wrap"
        initial={{ y: 36, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
      >
        {children}
      </motion.div>
    </section>
  );
}
function Location() {
  return p.confirmed && p.cityState ? (
    <a
      className="underline"
      href={
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(p.street + ", " + p.cityState)
      }
    >
      {p.street}, {p.cityState}
    </a>
  ) : null;
}
const examples = [
  [
    "Chego em casa sem energia para cozinhar.",
    "Vamos montar duas opções de jantar rápido com o que você costuma ter na geladeira. Assim, nos dias mais longos, você já tem uma escolha possível.",
  ],
  [
    "No fim de semana, sinto que perdi a semana toda.",
    "Vamos olhar para o sábado junto com o resto da semana e planejar como aproveitar uma refeição com amigos sem sentir que precisa recomeçar do zero.",
  ],
  [
    "Almoço na rua e nunca sei o que escolher.",
    "Podemos usar o cardápio do restaurante perto do trabalho para pensar em combinações que você gosta e consegue pagar.",
  ],
  [
    "Até começo bem, mas logo enjoo da dieta.",
    "Vamos partir dos pratos que você já gosta de preparar e criar variações para que o plano continue interessante depois da primeira semana.",
  ],
];
function Routine() {
  const [choice, select] = useState(0);
  const reduced = useReducedMotion();
  return (
    <div className="choices">
      {examples.map(([title, body], i) => (
        <div key={title}>
          <button
            aria-expanded={choice === i}
            onClick={() => select(choice === i ? -1 : i)}
          >
            {title}
            <Plus />
          </button>
          <AnimatePresence initial={false}>
            {choice === i && (
              <motion.div
                style={{ overflow: "hidden" }}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.32 }}
              >
                <p>{body}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      <CTA label="Quero adaptar o plano à minha rotina" />
    </div>
  );
}
function Balance() {
  const move = useMotionValue(0);
  const tilt = useSpring(move, { stiffness: 70, damping: 14 });
  const { scrollY } = useScroll();
  const rise = useTransform(scrollY, [0, 850], [0, -65]);
  const quiet = useReducedMotion();
  return (
    <figure
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        move.set(((e.clientX - r.left - r.width / 2) / r.width) * 10);
      }}
      onPointerLeave={() => move.set(0)}
    >
      <svg
        aria-hidden="true"
        className="orbit"
        viewBox="0 0 600 720"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1.1" opacity=".42">
          <ellipse
            cx="300"
            cy="375"
            rx="395"
            ry="165"
            transform="rotate(-34 300 375)"
          />
          <ellipse cx="300" cy="375" rx="332" ry="304" strokeDasharray="2 8" />
        </g>
        {[
          [58, 202, 18],
          [88, 186, 7],
          [552, 521, 22],
          [23, 550, 10],
          [516, 152, 11],
        ].map(([x, y, r]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${r / 20})`}
            fill="currentColor"
            d="M0 -22Q2 -2 18 0Q2 2 0 22Q-2 2 -18 0Q-2 -2 0 -22"
          />
        ))}
      </svg>
      <motion.img
        fetchPriority="high"
        src={p.heroPhoto}
        alt="Pêssegos e cerejas em equilíbrio"
        style={quiet ? {} : { rotate: tilt, y: rise }}
      />
    </figure>
  );
}
function Goals() {
  const [index, pick] = useState(0);
  const names = [
    "Emagrecimento saudável",
    "Reeducação alimentar",
    "Ganho de massa muscular",
    "Nutrição e doenças crônicas",
    "Saúde e qualidade de vida",
  ];
  return (
    <div className="goals">
      <div>
        {names.map((name, i) => (
          <button key={i} aria-pressed={index === i} onClick={() => pick(i)}>
            <span>0{i + 1}</span>
            {name}
            <ArrowUpRight />
          </button>
        ))}
      </div>
      <div className="answer" aria-live="polite">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <small>Objetivo 0{index + 1}</small>
          <h3>{names[index]}</h3>
          <p>{t[[193, 199, 203, 207, 211][index]]}</p>
          <CTA
            label="Conversar sobre esse objetivo"
            msg={
              index
                ? "Olá, Vitória! Gostaria de saber mais sobre " +
                  names[index].toLowerCase() +
                  "."
                : t[371]
            }
          />
        </motion.div>
      </div>
    </div>
  );
}
function App() {
  const { scrollYProgress } = useScroll();
  const [past, setPast] = useState(false);
  React.useEffect(() => {
    const target = document.querySelector(".actions")!;
    const observer = new IntersectionObserver(
      ([entry]) => setPast(entry.boundingClientRect.bottom < 70),
      { rootMargin: "-70px 0px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  const [open, set] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <header
        onKeyDown={(e) => e.key === "Escape" && set(false)}
        onClick={(e) => (e.target as Element).closest("a, .btn") && set(false)}
      >
        <div className="wrap flex items-center justify-between">
          <Logo />
          <nav className={open ? "open" : ""}>
            {nav.map((s, i) => (
              <a key={s} href={"#" + ids[i]}>
                {s}
              </a>
            ))}
          </nav>
          <CTA
            label="Agendar consulta"
            msg="Olá, Vitória! Gostaria de agendar uma consulta."
          />
          <button
            className="toggle"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <motion.div
        aria-hidden
        className="progress"
        style={{ scaleX: scrollYProgress }}
      />
      <main>
        <section id="inicio">
          <div className="wrap hero">
            <div className="intro">
              <a className="by" href="#sobre">
                <img src={p.aboutPhoto} alt="" />
                Com Vitória Felix • Nutricionista
              </a>
              <h1>
                Nutrição
                <br />
                <em>pra vida real.</em>
              </h1>
              <p>
                Quer emagrecer sem deixar de sair pra jantar? Vamos criar um
                plano que funcione na segunda de manhã e no sábado à noite.
              </p>
              <div className="actions">
                <CTA label="Quero agendar uma consulta" msg={t[371]} />
                <a className="more" href="#consulta">
                  Como funciona <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <Balance />
          </div>
          <div className="wrap edge">
            <a href="#sobre">
              <ArrowDown size={17} /> Conheça a Vitória
            </a>
            <span>Presencial　 /　 Online　 /　 Domiciliar</span>
          </div>
        </section>
        <Block id="sobre" cls="split">
          <div className="portrait">
            {p.aboutPhoto ? (
              <img loading="lazy" src={p.aboutPhoto} alt={p.name} />
            ) : (
              <blockquote>
                “{t[175]}”<br />
                <br />
                Vitória Felix
              </blockquote>
            )}
          </div>
          <div>
            <small>Sobre mim</small>
            <h2>
              Prazer, sou a <em>Vitória.</em>
            </h2>
            {[165, 167, 169, 171].map((i) => (
              <p key={i}>{t[i]}</p>
            ))}

            <CTA label={t[179]} />
          </div>
        </Block>
        <Block cls="sand split">
          <div>
            <small>Isso acontece com você?</small>
            <h2>
              Quando a rotina <em>aperta…</em>
            </h2>

            <p>{t[139]}</p>
          </div>
          <Routine />
        </Block>
        <Block id="especialidades">
          <small>Especialidades</small>
          <h2>
            O que te traz <em>aqui?</em>
          </h2>
          <Goals />
        </Block>
        <Block cls="dark split">
          <div>
            <small>Meu acompanhamento</small>
            <h2>{t[223]}</h2>
            <p>{t[227]}</p>
            <blockquote>{t[241]}</blockquote>
            <CTA
              label={t[245]}
              msg="Olá, Vitória! Como posso iniciar o acompanhamento?"
            />
          </div>
          <img
            className="meal"
            loading="lazy"
            src="/mesa.webp"
            alt="Salada de pêssegos com folhas e burrata"
          />
        </Block>
        <Block id="consulta" cls="split">
          <div>
            <small>Passo a passo</small>
            <h2>
              Da primeira conversa <em>ao retorno.</em>
            </h2>
            <blockquote>{t[273]}</blockquote>
          </div>
          <div>
            {[251, 255, 259, 263, 267].map((i, j) => (
              <motion.details
                initial={{ x: -12 }}
                whileInView={{ x: 0 }}
                className="step"
                key={i}
                open={j === 0}
              >
                <summary>
                  <b>0{j + 1}</b>
                  {t[i]}
                  <Plus />
                </summary>
                <p>{t[i + 2]}</p>
              </motion.details>
            ))}
          </div>
        </Block>
        <Block cls="sand">
          <small>Modalidades</small>
          <h2>
            Onde a gente <em>se encontra?</em>
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[MapPin, Video, House].map((Icon, i) => (
              <article key={i}>
                <Icon />
                <h3>{["Presencial", "Online", "Domiciliar"][i]}</h3>
                <p>{t[285 + i * 4]}</p>
                {!i && <Location />}
                <div>
                  <CTA
                    kind="link"
                    label="Consultar disponibilidade"
                    msg={t[[379, 375, 383][i]]}
                  />
                </div>
              </article>
            ))}
          </div>
        </Block>
        <Block id="duvidas" cls="split">
          <h2>
            Ficou alguma <em>dúvida?</em>
          </h2>
          <div>
            {[303, 307, 311, 315, 319, 323, 327].map((i) => (
              <details key={i}>
                <summary>
                  {t[i]}
                  <Plus />
                </summary>
                <p>{t[i + 2]}</p>
              </details>
            ))}
          </div>
        </Block>
        <Block cls="dark text-center">
          <h2>
            Não precisa esperar <em>até segunda.</em>
          </h2>
          <p>{t[341]}</p>
          <CTA
            label={t[345]}
            msg="Olá, Vitória! Quais horários estão disponíveis para minha primeira consulta?"
          />
          <p>{t[349]}</p>
        </Block>
      </main>
      <footer className="wrap flex flex-wrap justify-between items-center gap-6">
        <Logo />
        {p.crn && <span>{p.crn}</span>}
        <Location />
        {ok && (
          <CTA
            label={p.whatsapp.replace(
              /^(55)(\d{2})(\d{4,5})(\d{4})$/,
              "WhatsApp +$1 ($2) $3-$4",
            )}
            kind="link"
          />
        )}
        {p.instagramUrl && <a href={p.instagramUrl}>Instagram</a>}
        <button onClick={() => show("privacy")}>Política de Privacidade</button>
        © {new Date().getFullYear()} Vitória Felix. Todos os direitos
        reservados.
      </footer>
      <CTA label="Vamos conversar?" kind="float" />
      {past && <CTA label="Agendar consulta" kind="mobile" />}
      {["agenda", "privacy"].map((id, i) => (
        <dialog key={id} id={id} aria-labelledby={id + "Title"}>
          <h3 id={id + "Title"}>
            {i ? "Política de Privacidade" : "Agendamento"}
          </h3>
          <p>
            {i
              ? "Esta página não usa formulários, cookies de publicidade ou rastreadores. A hospedagem pode registrar IP e dados técnicos para entregar e proteger o site. Ao abrir links externos, valem as políticas dos respectivos serviços. No WhatsApp, você decide se envia a mensagem sugerida. Para agendar, informe apenas os dados de contato necessários. Solicitações sobre seus dados podem ser feitas diretamente à nutricionista pelo canal profissional divulgado nesta página."
              : "O agendamento pelo site ainda não está disponível. O WhatsApp profissional será divulgado aqui em breve."}
          </p>
          <form method="dialog">
            <button className="btn">Fechar</button>
          </form>
        </dialog>
      ))}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
