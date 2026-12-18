/* Sintaxis de colores para JavaScript, HTML, CSS y JSON. Clases: c comentario, s texto, k palabra, t nombre, n número. */
(() => {
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // Cada grupo con nombre de la expresión es la clase CSS del trozo que encuentra.
  function pintar(codigo, patron) {
    let html = "", fin = 0;
    for (const m of codigo.matchAll(patron)) {
      const clase = Object.keys(m.groups).find(g => m.groups[g] !== undefined);
      html += esc(codigo.slice(fin, m.index)) + `<span class="${clase}">${esc(m[0])}</span>`;
      fin = m.index + m[0].length;
    }
    return html + esc(codigo.slice(fin));
  }
  const JS = /(?<c>(?<![:\\])\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<s>`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(?<k>as|async|await|break|case|catch|class|const|continue|default|delete|do|else|export|extends|false|finally|for|from|function|if|import|in|instanceof|let|new|null|of|return|static|super|switch|this|throw|true|try|typeof|undefined|var|void|while|yield)\b|\b(?<n>\d+(?:\.\d+)?)\b|(?<t>\b(?:console|document|window|localStorage|Math|JSON|Promise|Set|Map|Object|Array|Number|String|Boolean|Date|Error|TypeError|FormData|CustomEvent|Event|HTMLElement|customElements)\b|[A-Za-z_$][\w$]*(?=\())/g;
  const CSS = /(?<c>\/\*[\s\S]*?\*\/)|(?<s>"[^"\n]*"|'[^'\n]*')|(?<k>@[\w-]+)|(?<t>[\w-]+(?=\s*:[^{}\n]*(?:;|\}|$)))|(?<n>#[0-9a-fA-F]{3,8}\b|-?\b\d+(?:\.\d+)?(?:px|rem|em|%|s|ms|vh|vw|deg|fr)?)|(?<v>[.#]?[A-Za-z_*:][\w:.-]*(?=[^{};]*\{))/gm;
  const HTML = /(?<c><!--[\s\S]*?-->)|(?<k><\/?[A-Za-z][\w-]*|<!doctype|\/?>)|(?<s>"[^"\n]*"|'[^'\n]*')|(?<t>\b[\w-]+(?==["']))/gi;
  // En HTML, lo que va dentro de <script> y <style> se colorea en su lenguaje.
  function html(codigo) {
    return codigo.split(/(<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>)/i).map(trozo => {
      const m = trozo.match(/^(<(script|style)\b[^>]*>)([\s\S]*)(<\/(?:script|style)>)$/i);
      return m ? pintar(m[1], HTML) + pintar(m[3], m[2].toLowerCase() === "script" ? JS : CSS) + pintar(m[4], HTML) : pintar(trozo, HTML);
    }).join("");
  }
  window.colorear = (codigo, lang = "js") => {
    lang = lang.toLowerCase();
    if (lang === "text") return esc(codigo);
    if (lang === "html" || lang === "xml" || (!lang && /^\s*</.test(codigo))) return html(codigo);
    if (lang === "css") return pintar(codigo, CSS);
    if (!lang) {   // bloques sin lenguaje: los árboles y dibujos quedan sin color
      if (/[│├└┌]|^\s*\|/m.test(codigo)) return esc(codigo);
      if (/^\s*(@[\w-]+|[.#]?[\w-]+[^\n=;()]*\{\s*$)/m.test(codigo) && /^\s*[\w-]+\s*:\s*[^\n]+;/m.test(codigo) && !/\b(const|let|function|=>)/.test(codigo)) return pintar(codigo, CSS);
      return /;\s*$|\b(const|let|function|class|import|console)\b|=>|\w\(.*\)/m.test(codigo) ? pintar(codigo, JS) : esc(codigo);
    }
    return pintar(codigo, JS);
  };
})();
