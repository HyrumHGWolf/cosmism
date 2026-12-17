"use client";

import { useEffect } from "react";

/** Keep /task on pure white even though the root app body is sketchbook cream. */
export function TaskChrome() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      htmlBg: html.style.background,
      htmlBgColor: html.style.backgroundColor,
      bodyBg: body.style.background,
      bodyBgColor: body.style.backgroundColor,
      bodyBgImage: body.style.backgroundImage,
    };

    const surface = "#f7f9fc";
    html.style.setProperty("background", surface, "important");
    html.style.setProperty("background-color", surface, "important");
    body.style.setProperty("background", surface, "important");
    body.style.setProperty("background-color", surface, "important");
    body.style.setProperty("background-image", "none", "important");
    html.classList.remove("sketchbook-snap");

    return () => {
      html.style.background = prev.htmlBg;
      html.style.backgroundColor = prev.htmlBgColor;
      body.style.background = prev.bodyBg;
      body.style.backgroundColor = prev.bodyBgColor;
      body.style.backgroundImage = prev.bodyBgImage;
    };
  }, []);

  return null;
}
