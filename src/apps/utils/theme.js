export const BLUE = "#1a56db";
export const YELLOW = "#FFCC00";
export const LANGS = ["id", "en", "fr"];

export const theme = ({ dark, BLUE }) => ({
  bg: dark ? "#0f1219" : "#eef0f5",
  page: dark ? "#171b27" : "#ffffff",
  sidebar: dark ? "#131620" : "#f6f7fc",
  sidebarBorder: dark ? "#21263a" : "#e2e7f2",
  border: dark ? "#21263a" : "#dde3ef",
  accentBg: dark ? "#172045" : "#eaf0fd",
  accentLight: dark ? "#5b9bf8" : BLUE,
  text: dark ? "#dce3f2" : "#18203a",
  textSub: dark ? "#7a84a8" : "#58607e",
  textFaint: dark ? "#363d5a" : "#aab2cc",
  tag: dark ? "#1c2240" : "#e6ecf8",
  tagText: dark ? "#7ba5f8" : BLUE,
  barBg: dark ? "#21263a" : "#dde6f8",
  row: dark ? "#171b27" : "#ffffff",
  shadow: dark
    ? "0 8px 48px rgba(0,0,0,0.55)"
    : "0 8px 48px rgba(26,86,219,0.09)",
  cardBorder: dark ? "#21263a" : "#dce6f5",
  divider: dark ? "#21263a" : "#e2e8f4",
});
