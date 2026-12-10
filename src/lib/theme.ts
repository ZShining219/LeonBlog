export const THEME_KEY = "leonblog-theme";

/**
 * 在 <head> 中同步执行：首帧前应用保存的主题，避免闪烁；
 * 同时加上 js class，滚动揭示的隐藏初态只在脚本可用时生效。
 */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")d.setAttribute("data-theme",t)}catch(e){}})()`;

export function isDarkNow(): boolean {
  const t = document.documentElement.dataset.theme;
  return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
}

/** 主题变化时回调：手动切换（data-theme）或系统设置变化。返回取消订阅函数。 */
export function subscribeTheme(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const media = matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", callback);
  };
}
