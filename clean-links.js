// Removes the tracking tags AI assistants add to links (utm_source=chatgpt.com etc).
// Your own campaign tags are left alone.
(() => {
  const ai = "(chatgpt|chat\\.openai|openai|gemini(\\.google)?|bard(\\.google)?|claude|anthropic|perplexity|copilot(\\.microsoft)?|grok|deepseek|mistral|meta\\.ai|you\\.com|phind|poe)";
  const tagged = new RegExp("^" + ai + "(\\.com|\\.ai)?$", "i");       // utm_source=
  const domain = new RegExp("^(?=.*\\.(com|ai)$)" + ai + "(\\.com|\\.ai)?$", "i"); // ref= / source=

  function cleanOne(link) {
    const m = link.match(/^([^?#]*)\?([^#]*)(#.*)?$/);
    if (!m) return link;
    const parts = m[2].split("&");
    const read = (p) => {
      const [k, v = ""] = p.split("=");
      let val = v;
      try { val = decodeURIComponent(v); } catch (e) {}
      return [k.toLowerCase(), val.replace(/[).,;:!\]\/]+$/, "")];
    };
    const fromAi = parts.some((p) => { const [k, v] = read(p); return k === "utm_source" && tagged.test(v); });
    const kept = parts.filter((p) => {
      const [k, v] = read(p);
      if (fromAi && k.startsWith("utm_")) return false;
      return !(/^(ref|source|referrer)$/.test(k) && domain.test(v));
    });
    if (kept.length === parts.length) return link;
    return m[1] + (kept.length ? "?" + kept.join("&") : "") + (m[3] || "");
  }

  // Cleans every link inside a piece of text. Wi-Fi codes are never touched.
  const clean = (text) =>
    /^WIFI:/i.test(text) ? text
      : String(text).replace(/(https?:\/\/|www\.|\b[a-z0-9-]+(\.[a-z0-9-]+)+\/)[^\s"'<>]*/gi, (m) => {
        const tail = m.match(/[).,;:!\]]*$/)[0]; // punctuation after the link
        return cleanOne(m.slice(0, m.length - tail.length)) + tail;
      });
  window.cleanAiLinks = clean;

  // The page's own address bar.
  const here = cleanOne(location.href);
  if (here !== location.href) try { history.replaceState(history.state, "", here); } catch (e) {}

  // Anything typed or pasted into a link or text box, before the page reads it.
  function fix(e) {
    const el = e.target;
    if (!el.matches || !el.matches('input[type=url], input[type=text], input:not([type]), textarea:not(#pasteBox):not(#aiPrompt)')) return;
    // While typing, wait until the box is left so a half-typed tag isn't cut.
    if (e.type === "input" && !/^insertFrom/.test(e.inputType || "")) return;
    const next = clean(el.value);
    if (next !== el.value) el.value = next;
  }
  document.addEventListener("input", fix, true);
  document.addEventListener("change", fix, true);
})();
