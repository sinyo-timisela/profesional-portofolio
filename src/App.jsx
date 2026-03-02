import React from "react";
import "./App.css";
import { useState, useEffect, useRef } from "react";
import { Translation } from "./apps/utils/datas/translation";
import NavHeader from "./apps/common/layouts/NavHeader";
import Portofolio from "./features/pages/Portofolio";
import { theme, LANGS, BLUE, YELLOW } from "./apps/utils/theme";
import { getAge } from "./apps/utils/getAge";
import { EUStars } from "./apps/utils/euStars";

const CV = {
  name: "Sinyo Gamma Timisela",
  credentials: "S.IP., ME",
  contact: {
    phone: "+62 821 9936 0763",
    email: "sgtimisela@gmail.com",
    dob: new Date(1986, 9, 28),
    sex: { id: "Laki-laki", en: "Male", fr: "Homme" },
  },
  publication: {
    link: "https://journal.um.ac.id/index.php/jesp/article/view/5329",
    vol: "Vol. 7, No. 2, 2015",
  },
  digital: [
    "Microsoft Office Suite",
    "SPSS",
    "Logic Pro X",
    "Final Cut Pro",
    "React / JavaScript",
    "Python (in training)",
  ],
  driverLicense: ["A", "C"],
};

export default function App() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("id");
  const [visible, setVisible] = useState({});
  const refs = useRef({});
  const t = Translation[lang];
  const c = theme({ dark });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setVisible((p) => ({ ...p, [e.target.id]: true }));
        }),
      { threshold: 0.1 },
    );
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const reg = (id) => (el) => {
    refs.current[id] = el;
  };
  const fi = (id) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0)" : "translateY(18px)",
    transition: "opacity 0.5s ease, transform 0.5s ease",
  });

  return (
    <div
      style={{
        background: c.bg,
        minHeight: "100vh",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        transition: "background 0.3s",
      }}
    >
      <NavHeader
        dark={dark}
        setDark={setDark}
        lang={lang}
        setLang={setLang}
        EUStars={EUStars}
        BLUE={BLUE}
        LANGS={LANGS}
        c={c}
        t={t}
        T={Translation}
      />
      <Portofolio
        dark={dark}
        setDark={setDark}
        lang={lang}
        setLang={setLang}
        EUStars={EUStars}
        BLUE={BLUE}
        LANGS={LANGS}
        c={c}
        t={t}
        T={Translation}
        CV={CV}
        getAge={getAge}
        visible={visible}
        reg={reg}
        fi={fi}
      />
    </div>
  );
}
