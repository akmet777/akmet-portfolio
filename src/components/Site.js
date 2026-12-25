"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { content, links } from "../content";
import { art, loadArt } from "./art";
import { LiveSipu, Sipu } from "./Sipu";
import Poster from "./Posters";
import ContactForm from "./Contact";

// The chosen language is kept in the browser. English is the default.
const KEY = "portfolio-language";
let picked = null;
const watchers = new Set();
const watchLang = (fn) => { watchers.add(fn); return () => watchers.delete(fn); };
const readLang = () => {
  if (!picked) {
    try { picked = localStorage.getItem(KEY); } catch {}
    if (picked !== "mn") picked = "en";
  }
  return picked;
};
const saveLang = (next) => {
  picked = next;
  try { localStorage.setItem(KEY, next); } catch {}
  watchers.forEach((fn) => fn());
};

// The page opens once the first screen is complete, or after this long anyway.
const MAX_WAIT = 7000;
// Fetched in reading order after the page opens, so they are there before the reader is.
const REST = [
  "sipu-idle.webp", "campus.webp", "crunch-logo.webp", "boss-stack.webp", "boss-queue.webp", "boss-binary_tree.webp",
  "sipu-run.webp", "snapfall-site.webp", "sipu-jump.webp", "junction-team.webp", "portrait.webp", "sipu-wave.webp", "sipu-win.webp",
];

function useOpening() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let live = true;
    const start = () => live && setOpen(true);
    const timer = setTimeout(start, MAX_WAIT);
    Promise.all([loadArt("sipu-power.webp"), document.fonts?.ready]).then(start);
    return () => { live = false; clearTimeout(timer); };
  }, []);
  useEffect(() => {
    if (open) REST.reduce((queue, file) => queue.then(() => loadArt(file)), Promise.resolve());
  }, [open]);
  return open;
}

// True when every listed picture is ready, so a scene appears whole.
function useWhole(files, open) {
  const [whole, setWhole] = useState(false);
  const key = files.join();
  useEffect(() => {
    if (!open) return;
    let live = true;
    Promise.all(key.split(",").map(loadArt)).then(() => live && setWhole(true));
    return () => { live = false; };
  }, [key, open]);
  return whole ? "whole" : "";
}

const Out = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
);

const Lettering = ({ as: Tag = "h2", children }) => <Tag className="lettering">{children}</Tag>;

function Medal({ place, i }) {
  return (
    <svg viewBox="0 0 200 230" className="medal" aria-hidden="true">
      <path d="M62 120L40 222L74 204L96 226L104 130ZM138 120L160 222L126 204L104 226L96 130Z" fill="#2b6f9e" stroke="#17120f" strokeWidth="6" strokeLinejoin="round" />
      <path
        d={Array.from({ length: 32 }, (_, k) => {
          const r = k % 2 ? 78 : 92, a = (k * Math.PI) / 16;
          return `${k ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)} ${(98 + r * Math.sin(a)).toFixed(1)}`;
        }).join("") + "Z"}
        fill={i === 1 ? "#d98a4a" : "#efb84c"} stroke="#17120f" strokeWidth="6" strokeLinejoin="round"
      />
      <circle cx="100" cy="98" r="60" fill="#fbf0d8" stroke="#17120f" strokeWidth="6" />
      <text x="100" y="116" textAnchor="middle" fontSize={place.length > 1 ? 44 : 64} dy={place.length > 1 ? 0 : 6} fill="#17120f" className="poster-type">{place}</text>
    </svg>
  );
}

export default function Site() {
  const lang = useSyncExternalStore(watchLang, readLang, () => "en");
  const story = useRef(null);
  const open = useOpening();
  const crunch = useWhole(["campus.webp", "crunch-logo.webp", "boss-stack.webp", "boss-queue.webp", "boss-binary_tree.webp", "sipu-run.webp"], open);
  const snapfall = useWhole(["snapfall-site.webp"], open);
  const t = content[lang];

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // The campus slides past while the reader scrolls, so Sipu appears to run.
  useEffect(() => {
    const el = story.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let queued = false;
    const move = () => {
      queued = false;
      const box = el.getBoundingClientRect();
      const p = (innerHeight - box.top) / (innerHeight + box.height);
      if (p > -0.1 && p < 1.1) el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
    move();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const swap = () => saveLang(lang === "en" ? "mn" : "en");

  const f = t.work.feature;
  const soon = t.work.soon;
  return (
    <div className={`reel ${open ? "open" : ""}`} lang={lang}>
      <div className="iris" aria-hidden="true" />
      <div className="leader" aria-hidden="true"><i /></div>

      <header>
        <nav aria-label="Main">
          {Object.entries(t.nav).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button type="button" onClick={swap} lang={lang === "en" ? "mn" : "en"}>{t.switchTo}</button>
      </header>

      <main>
        <section className="frame hero" id="top">
          <div className="rays" aria-hidden="true" />
          <div className="inner">
            <div className="words">
              <h1 className="lettering"><span>{t.hero.first}</span> <span>{t.hero.last}</span></h1>
              <p className="role">{t.hero.role}</p>
              <p className="row">
                <a className="btn" href="#work">{t.hero.work}</a>
                <a className="btn pale" href={`mailto:${links.email}`}>{t.hero.email}</a>
              </p>
              <p className="free">{t.hero.free}</p>
            </div>
            <div className="disc"><LiveSipu label={t.hero.poke} open={open} /></div>
          </div>
        </section>

        <section className="frame work" id="work">
          <div className="inner">
            <div className="marquee"><Lettering>{t.work.title}</Lettering></div>

            <article className="feature">
              <div className={`scene fade ${crunch}`} role="img" aria-label={f.alt} style={crunch ? { backgroundImage: `url(${art("campus.webp")})` } : undefined}>
                <img className="logo" src={art("crunch-logo.webp")} alt="" width="900" height="480" loading="lazy" />
                <img className="boss tree" src={art("boss-binary_tree.webp")} alt="" width="449" height="507" loading="lazy" />
                <img className="boss stack" src={art("boss-stack.webp")} alt="" width="423" height="487" loading="lazy" />
                <img className="boss queue" src={art("boss-queue.webp")} alt="" width="600" height="457" loading="lazy" />
                <Sipu loop="run" className="mirror" />
              </div>
              <div className="plate">
                <h3>{f.title}</h3>
                <p className="meta">{f.meta}</p>
                <p>{f.text}</p>
                <p className="tech">{f.tech}</p>
                <p className="row">{f.links.map(([label, url], i) => <Out key={url} className={i ? "btn pale" : "btn"} href={url}>{label}</Out>)}</p>
              </div>
            </article>

            <article className="feature next">
              <Out className="scene" href={soon.links[0][1]}>
                <span className={`window fade ${snapfall}`}>
                  <span className="bar">snapfall-game.vercel.app</span>
                  <img src={art("snapfall-site.webp")} alt={soon.alt} width="1200" height="717" loading="lazy" />
                </span>
              </Out>
              <div className="plate">
                <p className="badge">{soon.badge}</p>
                <h3>{soon.title}</h3>
                <p className="meta">{soon.meta}</p>
                <p>{soon.text}</p>
                <p className="tech">{soon.tech}</p>
                <p className="row">{soon.links.map(([label, url]) => <Out key={url} className="btn" href={url}>{label}</Out>)}</p>
              </div>
            </article>

            <div className="lobby">
              {t.work.posters.map((p) => (
                <article key={p.id}>
                  <Poster id={p.id} />
                  <div>
                    <h3>{p.title}</h3>
                    <p className="meta">{p.meta}</p>
                    <p>{p.text}</p>
                    <p className="tech">{p.tech}</p>
                    {p.links.length > 0 && <p className="links">{p.links.map(([label, url]) => <Out key={url} href={url}>{label}</Out>)}</p>}
                  </div>
                </article>
              ))}
            </div>

            <h3 className="sub">{t.work.shortsTitle}</h3>
            <ul className="shorts">
              {t.work.shorts.map(([name, text, tech, url]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{text}<small>{tech}</small></span>
                  {url && <Out href={url} aria-label={`${t.work.open}: ${name}`}>{t.work.open}</Out>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="frame story" id="jobs" ref={story}>
          <div className={`pan fade ${crunch}`} aria-hidden="true" style={crunch ? { backgroundImage: `url(${art("campus.webp")})` } : undefined} />
          <div className="inner">
            <Lettering>{t.jobs.title}</Lettering>
            <Sipu loop="run" />
            <ol>
              {t.jobs.list.map(([place, role, when, text]) => (
                <li key={place}>
                  <h3>{place}</h3>
                  <p className="meta">{role}<br />{when}</p>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="frame awards" id="awards">
          <div className="inner">
            <Lettering>{t.awards.title}</Lettering>
            <ul className="medals">
              {t.awards.top.map(([place, name, where], i) => (
                <li key={name}><Medal place={place} i={i} /><h3><span className="sr">{place} </span>{name}</h3><p>{where}</p></li>
              ))}
            </ul>
            <figure className="team">
              <img src={art("junction-team.webp")} alt={t.awards.team.alt} width="620" height="414" loading="lazy" />
              <figcaption>{t.awards.team.caption}</figcaption>
            </figure>
            <div className="shelf">
              <Sipu loop="win" />
              <div>
                <h3 className="sub">{t.awards.moreTitle}</h3>
                <ul>{t.awards.more.map(([name, year]) => <li key={name}><span>{name}</span><b>{year}</b></li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="frame about" id="about">
          <div className="inner">
            <div className="bio">
              <div className="photo"><img src={art("portrait.webp")} alt={t.about.portrait} width="720" height="720" loading="lazy" /></div>
              <div>
                <Lettering>{t.about.title}</Lettering>
                {t.about.text.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
            <div className="credits">
              <h3 className="sub">{t.about.creditsTitle}</h3>
              <dl>{t.about.credits.map(([role, names]) => <div key={role}><dt>{role}</dt><dd>{names.join(", ")}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section className="frame end" id="contact">
          <div className="inner">
            <div className="spot"><img src={art("sipu-wave.webp")} alt="" width="534" height="784" loading="lazy" /></div>
            <div>
              <Lettering>{t.contact.title}</Lettering>
              <p className="lead">{t.contact.text}</p>
              <p className="links">
                <a href={`mailto:${links.email}`}>{links.email}</a>
                <Out href={links.github}>GitHub</Out>
                <Out href={links.linkedin}>LinkedIn</Out>
              </p>
              <ContactForm copy={t.contact} />
            </div>
          </div>
        </section>
      </main>
      <footer>{t.footer}</footer>
    </div>
  );
}
