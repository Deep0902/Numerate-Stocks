// Plain module (no "use client") so the server layout can inline the script string.
export const THEME_KEY = "numerate-theme";
export const THEME_COLORS = { light: "#ffffff", dark: "#121212" }; // browser/phone bar colour = navbar colour

// Runs before the page draws: applies the saved (or system) theme so there's no white flash.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");
if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.classList.toggle("dark",t==="dark");
document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=t==="dark"?"${THEME_COLORS.dark}":"${THEME_COLORS.light}";});}catch(e){}})();`;
