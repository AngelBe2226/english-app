import { useState } from "react";
import { THEMES, COLLOCATIONS, PHRASAL, WORD_FORMATION } from "../data/vocabulary";
import SpeakButton from "../components/SpeakButton";
import Lesson from "../components/Lesson";
import { useProgress } from "../progress";

// Vocabulario por nivel: temas (con filtro CEFR y modo «tápate el español»),
// colocaciones, phrasal verbs y formación de palabras.

const TABS = [
  ["themes", "Por temas"],
  ["colloc", "Colocaciones"],
  ["phrasal", "Phrasal verbs"],
  ["form", "Formación de palabras"],
];
const LEVELS = ["Todos", "A1", "A2", "B1", "B2", "C1"];
const TONES = ["yellow", "mint", "sky", "lilac", "coral", "sand"];

export default function VocabularyPanel() {
  const [tab, setTab] = useState("themes");
  return (
    <div className="vocab-panel">
      <div className="vocab-tabs" role="tablist">
        {TABS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={"shadow-level" + (tab === id ? " active" : "")} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      {tab === "themes" && <Themes />}
      {tab === "colloc" && <Collocations />}
      {tab === "phrasal" && <Phrasal />}
      {tab === "form" && <Lesson lesson={WORD_FORMATION} tag="formación" />}
    </div>
  );
}

function Themes() {
  const { getVal, setVal, delVal } = useProgress();
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const [level, setLevel] = useState("Todos");
  const [hide, setHide] = useState(false);
  const [shown, setShown] = useState({});
  const theme = THEMES.find((t) => t.id === themeId);
  const words = theme.words.filter((w) => level === "Todos" || w[2] === level);
  const known = theme.words.filter((w) => getVal("vk:" + w[0]) === "1").length;

  return (
    <>
      <div className="sec-chips vocab-themes">
        {THEMES.map((t, k) => (
          <button key={t.id} className={"sec-chip" + (t.id === themeId ? " active" : "")} style={{ "--blk-tint": `var(--tint-${TONES[k % TONES.length]})` }} onClick={() => setThemeId(t.id)}>
            <span className="sec-chip-title">{t.es}</span>
          </button>
        ))}
      </div>

      <div className="vocab-bar">
        <div className="shadow-rate">
          {LEVELS.map((l) => (
            <button key={l} className={level === l ? "active" : ""} onClick={() => setLevel(l)}>
              {l}
            </button>
          ))}
        </div>
        <label className="vocab-hide">
          <input type="checkbox" checked={hide} onChange={(e) => (setHide(e.target.checked), setShown({}))} /> Tapar el español
        </label>
        <span className="vocab-known">
          {known}/{theme.words.length} sabidas
        </span>
      </div>

      <div className="track vocab-track">
        <div className="fill" style={{ width: (known / theme.words.length) * 100 + "%" }} />
      </div>

      <ul className="vocab-grid">
        {words.map(([en, es, lvl, ex]) => {
          const isKnown = getVal("vk:" + en) === "1";
          const reveal = !hide || shown[en];
          return (
            <li key={en} className={"vocab-card" + (isKnown ? " is-known" : "")}>
              <div className="vocab-top">
                <span className="vocab-en">{en}</span>
                <SpeakButton text={en.replace(/\s*\/\s*/g, ", ")} title="Escuchar" className="ex-speak" />
                <span className="lit-chip lit-chip--lvl">{lvl}</span>
              </div>
              {reveal ? (
                <span className="vocab-es">{es}</span>
              ) : (
                <button className="vocab-peek" onClick={() => setShown((s) => ({ ...s, [en]: true }))}>
                  ver significado
                </button>
              )}
              {ex && (
                <p className="vocab-ex">
                  {ex} <SpeakButton text={ex} title="Escuchar el ejemplo" className="ex-speak" />
                </p>
              )}
              <button className="vocab-mark" onClick={() => (isKnown ? delVal("vk:" + en) : setVal("vk:" + en, "1"))}>
                {isKnown ? "✓ La sé" : "Marcar como sabida"}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Collocations() {
  return (
    <>
      <p className="lit-intro">
        Una <b>colocación</b> es una combinación que los nativos usan siempre: se dice <i>make a mistake</i>, no <i>do a mistake</i>. Apréndelas en bloque, no palabra a palabra.
      </p>
      <div className="vocab-colloc">
        {COLLOCATIONS.map((c, k) => (
          <section key={c.verb} className="vocab-coll" style={{ "--blk-tint": `var(--tint-${TONES[k % TONES.length]})` }}>
            <header>
              <b>{c.verb}</b>
              <span>{c.es}</span>
            </header>
            <ul>
              {c.items.map(([en, es]) => (
                <li key={en}>
                  <SpeakButton text={en} title="Escuchar" className="ex-speak" />
                  <span className="lx-ph-en">{en}</span>
                  <span className="lx-ph-es">{es}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function Phrasal() {
  return (
    <>
      <p className="lit-intro">
        Un <b>phrasal verb</b> es verbo + partícula (<i>up, off, out…</i>) con un significado nuevo. Ordenados por verbo base y con nivel. Ojo al orden: con objeto, muchos se separan (<i>turn <b>it</b> off</i>, no <i>turn off it</i>).
      </p>
      <div className="vocab-colloc">
        {PHRASAL.map((g, k) => (
          <section key={g.verb} className="vocab-coll" style={{ "--blk-tint": `var(--tint-${TONES[(k + 2) % TONES.length]})` }}>
            <header>
              <b>{g.verb}</b>
              <span>{g.items.length} phrasal verbs</span>
            </header>
            <ul>
              {g.items.map(([pv, es, ex, lvl]) => (
                <li key={pv} className="vocab-pv">
                  <SpeakButton text={ex} title="Escuchar el ejemplo" className="ex-speak" />
                  <span className="lx-ph-en">
                    {pv} <span className="lit-chip lit-chip--lvl">{lvl}</span>
                  </span>
                  <span className="lx-ph-es">
                    {es} · <i>{ex}</i>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
