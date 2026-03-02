import React from "react";
import Hero from "./components/Hero";
import { Translation as T } from "../../apps/utils/datas/translation";
import { getAge } from "../../apps/utils/getAge";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";
import Footer from "./components/Footer";

export default function Portofolio({
  dark,
  setDark,
  lang,
  setLang,
  BLUE,
  EUStars,
  t,
  LANGS,
  CV,
  c,
  visible,
  fi,
  reg,
}) {
  return (
    <div
      className="page-wrap"
      style={{ maxWidth: 1000, margin: "0 auto", padding: "22px 14px 52px" }}
    >
      <div
        style={{
          background: c.page,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: c.shadow,
          border: `1px solid ${c.border}`,
          transition: "all 0.3s",
        }}
      >
        <Hero
          dark={dark}
          setDark={setDark}
          lang={lang}
          setLang={setLang}
          EUStars={EUStars}
          BLUE={BLUE}
          LANGS={LANGS}
          t={t}
          T={T}
          CV={CV}
          c={c}
          getAge={getAge}
        />

        <div className="cv-layout" style={{ display: "flex" }}>
          <Sidebar
            c={c}
            t={t}
            BLUE={BLUE}
            reg={reg}
            fi={fi}
            visible={visible}
            dark={dark}
          />
          <Main reg={reg} fi={fi} c={c} t={t} BLUE={BLUE} dark={dark} />
        </div>
        <Footer c={c} BLUE={BLUE} t={t} />
      </div>
    </div>
  );
}
