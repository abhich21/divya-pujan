import React, { useEffect, useState } from "react";
import { Switch } from "antd";
import "./ThemeSwitcher.css";

const ThemeSwitcher = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="theme-switcher">
      <span>{dark ? "🌙 Dark" : "☀️ Light"}</span>
      <Switch checked={dark} onChange={() => setDark(!dark)} />
    </div>
  );
};

export default ThemeSwitcher;
