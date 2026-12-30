(function(){
const SEARCH_TEXTS = {"ru": {"open": "Поиск", "ask": "Слово, имя или год", "close": "Закрыть", "all": "Всё", "filter": "Что показать", "found": ["находка", "находки", "находок"], "more": "Показать ещё {}", "when": "Когда", "era": "Период", "where": "Где", "page": "Страница", "hint": "Слово можно писать в любой форме: по «войска» найдутся «войско» и «войсками». Например:", "examples": ["войска", "царица Тамар", "1121", "квеври", "землетрясение"], "fixed": "Показано по слову «{}».", "part": "Записи со всеми словами сразу нет. Вот те, где есть хотя бы часть.", "none": "По запросу «{}» на сайте ничего нет.", "other": "Искать по-английски", "wait": "Загружаю указатель…", "fail": "Указатель не загрузился. Проверьте связь и откройте поиск ещё раз."}, "en": {"open": "Search", "ask": "A word, a name or a year", "close": "Close", "all": "All", "filter": "Kind of result", "found": ["result", "results"], "more": "Show {} more", "when": "When", "era": "Period", "where": "Where", "page": "Page", "hint": "Any form of a word will do: “fought” also finds “fight” and “fighting”. For example:", "examples": ["troops", "Queen Tamar", "1121", "qvevri", "earthquake"], "fixed": "Showing results for “{}”.", "part": "No entry has all these words. Here is what has some of them.", "none": "Nothing on the site matches “{}”.", "other": "Search in Russian", "wait": "Loading the index…", "fail": "The index did not load. Check your connection and open the search again."}};
const SEARCH_COLOURS = {"history": "#9CC9DF", "architecture": "#1A1A18", "art": "#C9BBDD", "food": "#F0D27C", "nature": "#B3C9AA", "tbilisi": "#CB2B26"};
const SEARCH_STYLE = "/* окно поиска: лист сверху страницы, в нём строка запроса и находки. Живёт в теневом DOM */\n:host{all:initial}\n*{box-sizing:border-box;min-width:0}\ndialog{position:fixed;inset:0 0 auto;width:100%;max-width:none;max-height:100vh;max-height:100dvh;margin:0;padding:0;border:0;border-bottom:4px solid #CB2B26;\noverflow:auto;overscroll-behavior:contain;background:#F8F7F2;color:#1A1A18;font:400 16px/24px \"Golos Text\",system-ui,sans-serif;text-align:left}\ndialog::backdrop{background:rgba(26,26,24,.55)}\n:focus-visible{outline:3px solid #1A1A18;outline-offset:2px}\n.in{max-width:1240px;margin-inline:auto;padding-inline:clamp(12px,3.2vw,40px)}\nbutton{font:inherit;color:inherit;background:none;border:1px solid #1A1A18;border-radius:3px;cursor:pointer}\nbutton:hover{background:#EFEDE6}\n\n/* строка запроса остаётся на виду, пока читатель листает находки */\n.ask{position:sticky;top:0;z-index:2;background:#F8F7F2;padding-block:12px}\n.ask form{display:flex;gap:10px}\n.ask label{flex:1;position:relative;display:block}\n.ask label svg{position:absolute;left:14px;top:14px;pointer-events:none}\ninput{width:100%;height:48px;padding:0 14px 0 46px;border:1px solid #1A1A18;border-radius:3px;background:#fff;color:inherit;font:400 19px/1 \"Golos Text\",system-ui,sans-serif;-webkit-appearance:none;appearance:none}\ninput:focus-visible{outline-width:2px;outline-offset:-1px}\ninput::placeholder{color:#66635B;opacity:1}\ninput::-webkit-search-cancel-button{display:none}\n.shut{flex:none;height:48px;padding-inline:16px}\n.shut svg{display:none}\n\n.tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;padding-bottom:14px}\n.tools p{margin:0}\n.count{font-weight:500}\n.word{color:#66635B}\n.groups{display:flex;flex-wrap:wrap;gap:6px}\n.groups button{min-height:34px;padding-inline:11px;border-color:#8F897B;font-size:15px;white-space:nowrap}\n.groups small{font-size:13.5px;color:#66635B;margin-left:3px}\n.groups [aria-pressed=true]{background:#1A1A18;border-color:#1A1A18;color:#fff}\n.groups [aria-pressed=true] small{color:#D8D3C7}\n.hint{padding-bottom:22px}\n.hint p{margin:0 0 10px;color:#332F28}\n.hint .groups button{border-color:#C2BDAE;background:#fff}\na{color:inherit}\n\nol{list-style:none;margin:0;padding:0 0 26px}\nli{position:relative;display:grid;grid-template-columns:128px minmax(0,1fr) 264px;gap:0 30px;padding-block:15px 17px;border-top:1px solid #D6D2C6}\n.kind{padding-top:3px;font-size:14px;line-height:20px;color:#66635B}\nh3{margin:0;font:500 21px/26px Oswald,sans-serif}\nh3 a{text-decoration:none}\nh3 a::after{content:\"\";position:absolute;inset:0}\nli:hover h3 a{text-decoration:underline;text-decoration-color:#CB2B26;text-decoration-thickness:2px;text-underline-offset:5px}\nh3 a:focus-visible{outline:none}\nli:focus-within{outline:3px solid #1A1A18;outline-offset:-1px}\n.about{margin:1px 0 0;font-weight:500;font-size:15px;line-height:22px}\n.bit{margin:5px 0 0;max-width:72ch;color:#332F28}\nmark{background:#F0D27C;color:inherit;padding-inline:2px;margin-inline:-2px;border-radius:2px}\ndl{margin:3px 0 0;font-size:14px;line-height:20px;color:#66635B}\ndl div{margin-bottom:4px}\ndt{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\ndd{margin:0}\n.when{color:#1A1A18;font-weight:500}\n.page{padding-left:19px;color:#1A1A18}\n.page::before{content:\"\";float:left;width:10px;height:10px;margin:5px 0 0 -19px;background:var(--c);outline:1px solid rgba(26,26,24,.4)}\n.more{display:block;width:100%;min-height:46px;margin-bottom:26px}\n.none{padding-block:6px 26px}\n.none p{margin:0 0 8px}\n\n@media(max-width:900px){li{grid-template-columns:minmax(0,1fr) 220px;gap:0 24px}.kind{grid-column:1/-1;padding:0 0 1px}}\n@media(max-width:680px){\nli{display:block;padding-block:13px 15px}\n.ask{padding-block:10px}\n.shut{width:48px;padding:0}.shut span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.shut svg{display:block;margin:auto}\ndl{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:9px}dl div{margin:0}\n.groups{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:calc(-1*clamp(12px,3.2vw,40px));padding:3px clamp(12px,3.2vw,40px)}\n.groups::-webkit-scrollbar{display:none}.groups button{flex:none;min-height:38px}\n.tools{padding-bottom:9px}\n}\n@media print{:host{display:none}}\n";
/* Поиск, чистая часть: указатель и запрос на входе, находки на выходе. Страницу не трогает,
   поэтому её можно проверить без браузера: node build/search_try.js ru войска */
function searchEngine(data){
  const WORD = /[\p{L}\p{N}]+/gu;
  const plain = text => text.toLowerCase().replace(/ё/g, "е");
  const split = text => plain(text).match(WORD) || [];

  // во сколько раз слово в этом месте записи важнее слова в тексте
  const WEIGHT = {title:9, about:5, names:4, when:5, place:3.5, kind:3, era:2};
  // насколько хороша находка: то же слово, другая его форма, родственное слово, начало слова
  const SAME = 1, FORM = .92, KIN = .4, START = .6;

  /* ── слова: у каждого номер, список записей и формы ── */
  const ids = new Map(), words = [], where = [];
  function numbers(text, doc){
    return split(text).map(word => {
      let id = ids.get(word);
      if(id === undefined){ id = words.length; ids.set(word, id); words.push(word); where.push(new Set()); }
      where[id].add(doc);
      return id;
    });
  }

  const docs = data.docs.map(([page, at, group, kind, title, about, text, names, when, era, place], n) => {
    const doc = {page:data.pages[page], at, group, kind:data.kinds[kind], title, about, names, when, era:data.eras[era], place:data.places[place]};
    doc.parts = text.map(part => Array.isArray(part) ? {at:part[0], era:data.eras[part[1]], text:part[2]} : {text:part});
    doc.fields = Object.keys(WEIGHT).map(name => [WEIGHT[name], numbers(doc[name], n), name]);
    doc.parts.forEach(part => { part.words = numbers(part.text, n); part.about = part.era ? numbers(part.era, n) : []; });
    return doc;
  });

  // словарь форм: {«о а у ом»: «войск мест сел»}, первое окончание даёт начальную форму
  const tails = Object.keys(data.words).map(x => x.split(" ")), stems = new Map();
  Object.values(data.words).forEach((row, set) => row.split(" ").forEach(stem => {
    if(stems.has(stem)) stems.get(stem).push(set); else stems.set(stem, [set]);
  }));
  /* Слова словаря, у которых есть такая форма: списки всех их форм. */
  function entries(word){
    const found = [];
    for(let i = 0; i <= word.length; i++)
      for(const set of stems.get(word.slice(0, i)) || [])
        if(tails[set].includes(word.slice(i))) found.push(tails[set].map(tail => word.slice(0, i) + tail));
    return found;
  }
  const kin = new Map();
  data.kin.forEach(row => { const heads = row.split(" "); heads.forEach(head => kin.set(head, (kin.get(head) || []).concat(heads))); });

  /* ── что считать находкой для одного слова запроса: {номер слова: насколько подходит} ── */
  function expand(word, unfinished){
    const found = new Map();
    const add = (form, value) => { const id = ids.get(form); if(id !== undefined && !(found.get(id) >= value)) found.set(id, value); };
    add(word, SAME);
    entries(word).forEach(forms => {
      forms.forEach(form => add(form, FORM));
      (kin.get(forms[0]) || []).forEach(head => entries(head).forEach(own => own[0] === head && own.forEach(form => add(form, KIN))));
    });
    // слово ещё не дописано; у грузинских слов окончаний мы не знаем
    if(!found.size && unfinished && word.length > 1 || /[ა-ჿ]/.test(word))
      words.forEach(form => { if(form.startsWith(word)) add(form, START); });
    return found;
  }

  /* Расстояние между словами: сколько букв вставить, убрать, заменить или переставить. Больше limit не считает. */
  function distance(a, b, limit){
    let old = [], row = Array.from({length:b.length + 1}, (_, j) => j);
    for(let i = 1; i <= a.length; i++){
      const next = [i];
      for(let j = 1; j <= b.length; j++){
        next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if(i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], old[j - 2] + 1);
      }
      if(Math.min(...next) > limit) return limit + 1;
      old = row; row = next;
    }
    return row[b.length];
  }
  /* Самое похожее слово сайта, если в запросе опечатка. */
  function nearest(word){
    let limit = word.length < 4 ? 0 : word.length < 7 ? 1 : 2, best = "", value = -1;
    if(!limit || /\d/.test(word)) return "";
    words.forEach((form, id) => {
      if(Math.abs(form.length - word.length) > limit || /\d/.test(form)) return;
      const far = distance(word, form, limit);
      if(far > limit) return;
      const now = where[id].size + (form[0] === word[0] ? 1000 : 0);
      if(far < limit || now > value){ best = form; value = far < limit ? now : Math.max(now, value); limit = far; }
    });
    return best;
  }

  /* ── запрос ── */
  const skip = new Set(data.skip.split(" "));
  const KEYS = {}; "qйwцeуrкtеyнuгiшoщpз[х]ъaфsыdвfаgпhрjоkлlд;ж'эzяxчcсvмbиnтmь,б.ю".match(/../g).forEach(x => { KEYS[x[0]] = x[1]; });

  function find(query){
    const typed = split(query), all = typed.filter(word => !skip.has(word));
    const asked = all.length ? all : typed;
    if(!asked.length) return {hits:[], asked, fixed:[]};
    const open = /[\p{L}\p{N}]$/u.test(query);   // за последним словом нет пробела: его, может быть, ещё пишут
    const fixed = [];
    let terms = asked.map((word, n) => expand(word, open && n === asked.length - 1));
    if(terms.every(term => !term.size) && data.lang === "ru" && /[a-z]/i.test(query)){
      const other = query.toLowerCase().replace(/./g, key => KEYS[key] || key), swapped = split(other).filter(word => !skip.has(word));
      const tried = swapped.map(word => expand(word, true));
      if(swapped.length && tried.every(term => term.size)){ terms = tried; fixed.push([query.trim(), other.trim()]); }
    }
    if(!fixed.length) terms = terms.map((term, n) => {
      if(term.size) return term;
      const near = nearest(asked[n]);
      if(near) fixed.push([asked[n], near]);
      return near ? expand(near, false) : term;
    });
    const sets = terms.map(term => { const own = new Set(); term.forEach((_, id) => where[id].forEach(n => own.add(n))); return own; });
    const real = terms.map((_, n) => n).filter(n => sets[n].size);
    if(!real.length) return {hits:[], asked, fixed:[]};
    let chosen = [...sets[real[0]]].filter(n => real.every(k => sets[k].has(n)));
    const part = !chosen.length || real.length < terms.length;   // всех слов сразу нет ни в одной записи
    if(!chosen.length) chosen = [...new Set(real.flatMap(k => [...sets[k]]))];
    const rare = terms.map((_, n) => Math.log(1 + docs.length / (1 + sets[n].size)));
    const hits = chosen.map(n => score(docs[n], terms, rare)).sort((a, b) => b.value - a.value || a.doc.title.localeCompare(b.doc.title));
    return {hits, asked, fixed, part:part && terms.length > 1, terms};
  }

  /* Сколько весит ряд слов: по каждому слову запроса лучшая находка и сколько раз, и стоят ли слова рядом. */
  function look(row, terms){
    const best = terms.map(() => 0), times = terms.map(() => 0);
    let near = 0, last = [-9, -9];
    row.forEach((id, i) => terms.forEach((term, n) => {
      const value = term.get(id);
      if(value === undefined) return;
      best[n] = Math.max(best[n], value); times[n] += value;
      if(last[0] === n - 1 && i - last[1] <= 2) near++;
      last = [n, i];
    }));
    return {best, times, near};
  }

  function score(doc, terms, rare){
    const met = terms.map(() => 0);
    let value = 0, named = false;   // named: заголовок отвечает на весь запрос
    doc.fields.forEach(([weight, row, name]) => {
      const seen = look(row, terms), share = seen.times.reduce((a, b) => a + b, 0) / Math.max(1, row.length);
      seen.best.forEach((x, n) => { value += rare[n] * weight * x * (.5 + .5 * Math.min(1, share)); met[n] = Math.max(met[n], x); });
      value += Math.min(1, seen.near) * weight * .6;
      if(name === "title") named = seen.best.every(Boolean);
    });
    const parts = doc.parts.map((part, n) => {
      const seen = look(part.words, terms), about = look(part.about, terms), size = part.words.length;
      let own = Math.min(2, seen.near) * .5;
      seen.times.forEach((x, k) => {
        own += rare[k] * (x / (x + .5 + size / 60) + about.best[k] * WEIGHT.era * .5);
        met[k] = Math.max(met[k], seen.best[k], about.best[k]);
      });
      // о чём запись, видно по её началу, а строка с данными говорит меньше, чем предложение
      return {n, own:own * (n ? 1 : 1.25) * (part.text.includes(" · ") ? .75 : 1)};
    }).sort((a, b) => b.own - a.own || a.n - b.n);
    if(parts.length) value += parts[0].own + .25 * parts.slice(1, 4).reduce((sum, x) => sum + x.own, 0);
    const whole = met.filter(Boolean).length / terms.length;
    // регион, который ищут по имени, открываем сегодняшним, а не в том периоде, где имя встретилось чаще
    const shown = parts.map(x => doc.parts[x.n]).find((part, n) => parts[n].own > 0 && !(named && part.at));
    return {doc, value:value * whole * whole, part:shown || doc.parts[0]};
  }

  /* ── что показать ── */
  /* Текст по кускам: [кусок, найденное ли это слово]. */
  function marked(text, terms){
    const out = [];
    let at = 0;
    for(const m of text.matchAll(WORD)){
      const id = ids.get(plain(m[0]));
      if(!terms.some(term => term.has(id))) continue;
      out.push([text.slice(at, m.index), false], [m[0], true]);
      at = m.index + m[0].length;
    }
    out.push([text.slice(at), false]);
    return out.filter(x => x[0]);
  }
  /* Отрывок вокруг найденного: по возможности с начала предложения. */
  function excerpt(text, terms, size){
    if(text.length <= size * 1.2) return text;
    const spots = [...text.matchAll(WORD)].map(m => [m.index, terms.findIndex(term => term.has(ids.get(plain(m[0]))))]).filter(x => x[1] >= 0);
    let from = 0, most = 0;
    spots.forEach(([start]) => {
      const inside = new Set(spots.filter(x => x[0] >= start && x[0] < start + size * .7).map(x => x[1])).size;
      if(inside > most){ most = inside; from = start; }
    });
    const before = text.slice(0, from), starts = [...before.matchAll(/[.!?…]»?\s+(?=[«“(]?[A-ZА-ЯЁ\d])/g)].map(m => m.index + m[0].length);
    let start = starts.length ? starts[starts.length - 1] : 0, lead = "";
    if(from - start > size * .55){ start = before.lastIndexOf(" ", from - size * .3) + 1; lead = "…"; }
    let end = start + size;
    if(end >= text.length) return lead + text.slice(start);
    const stop = text.slice(start, end).search(/[.!?…]»?(?!.*[.!?…]»?\s)\s[^.!?…]*$/);
    if(stop > size * .6 && start + stop > from) return lead + text.slice(start, start + stop + 1);
    end = text.lastIndexOf(" ", end);
    return lead + text.slice(start, end).replace(/[\s,;:—–-]+$/, "") + "…";
  }

  return {find, marked, excerpt, groups:data.groups};
}
if(typeof module !== "undefined") module.exports = searchEngine;

/* Поиск, окно: открывается кнопкой в шапке, клавишей «/» или Ctrl+K. Ищет find.js, а указатель языка
   (search.ru.js, search.en.js) грузится, когда поиск открыли в первый раз.
   Запрос стоит в адресе: ?q=войска. По нему кнопка «Назад» возвращает к тем же находкам. */
(function(){
  const lang = document.documentElement.lang === "ru" ? "ru" : "en", say = SEARCH_TEXTS[lang];
  const folder = new URL(".", document.currentScript.src);
  const STEP = 30;   // столько находок видно сразу
  let engine, loading, answer, group = "", shown = STEP, timer;

  const esc = text => text.replace(/[&<>"]/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;"}[c]));
  const fill = (text, value) => text.replace("{}", () => value);
  const amount = n => {   // 1 находка, 2 находки, 5 находок
    const forms = say.found, last = n % 10, two = n % 100;
    if(forms.length === 2) return n + " " + forms[n === 1 ? 0 : 1];
    return n + " " + forms[last === 1 && two !== 11 ? 0 : last > 1 && last < 5 && (two < 12 || two > 14) ? 1 : 2];
  };
  const GLASS = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.8"/><path d="M13 13l5 5"/></svg>';

  /* ── окно ── */
  const host = document.createElement("div"), root = host.attachShadow({mode:"open"});
  root.innerHTML = `<style>${SEARCH_STYLE}</style><dialog aria-label="${say.open}"><div>
    <div class="ask"><form class="in" role="search"><label>${GLASS}<input type="search" name="q" placeholder="${say.ask}" aria-label="${say.ask}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label>
      <button type="button" class="shut"><span>${say.close}</span><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14"/></svg></button></form></div>
    <div class="in body"></div></div></dialog>`;
  document.body.append(host);
  const box = root.querySelector("dialog"), input = root.querySelector("input"), body = root.querySelector(".body");

  function load(){
    return loading = loading || new Promise((done, fail) => {
      const script = document.createElement("script");
      window.searchData = data => { engine = searchEngine(data); done(); };
      script.src = new URL(`search.${lang}.js`, folder);
      script.onerror = () => { loading = null; script.remove(); fail(); };
      document.head.append(script);
    });
  }

  /* ── выдача ── */
  function row({doc, part}){
    const {terms} = answer, light = text => engine.marked(text, terms).map(([x, hit]) => hit ? `<mark>${esc(x)}</mark>` : esc(x)).join("");
    const [slug, page, subject] = doc.page, at = part && part.at || doc.at, names = light(doc.names);
    const title = light(doc.title), about = light(doc.about), text = part ? light(engine.excerpt(part.text, terms, 210)) : "";
    const facts = [["when", doc.when], ["era", part && part.era || doc.era], ["where", doc.place], ["page", page]].filter(x => x[1]).map(([key, value]) => `<div><dt>${say[key]}</dt><dd class="${key}">${light(value)}</dd></div>`).join("");
    const hidden = names.includes("<mark>") && !(title + about + text + facts).includes("<mark>");   // слово нашлось только в метках или в грузинском имени
    return `<li style="--c:${SEARCH_COLOURS[subject] || "#fff"}"><span class="kind">${light(doc.kind)}</span>
      <div><h3><a href="${slug}.html${at ? "#" + at : ""}">${title}</a></h3>${[["about", about], ["bit", text], ["bit", hidden && names]].map(x => x[1] ? `<p class="${x[0]}">${x[1]}</p>` : "").join("")}</div>
      <dl>${facts}</dl></li>`;
  }

  function hint(){
    body.innerHTML = `<div class="hint"><p>${say.hint}</p><div class="groups">${say.examples.map(x => `<button type="button" data-try="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>`;
  }

  function paint(){
    const {hits, fixed, part} = answer, found = group ? hits.filter(x => x.doc.group === group) : hits;
    const counts = {};
    hits.forEach(x => { counts[x.doc.group] = (counts[x.doc.group] || 0) + 1; });
    const kinds = Object.keys(engine.groups).filter(key => counts[key]);
    const chip = (key, name, n) => `<button type="button" data-group="${key}" aria-pressed="${key === group}">${name} <small>${n}</small></button>`;
    const other = lang === "ru" ? "../index.html" : "ru/index.html";
    body.innerHTML = !hits.length
      ? `<div class="none"><p role="status">${fill(say.none, esc(input.value.trim()))}</p><p><a href="${other}?q=${encodeURIComponent(input.value.trim())}" hreflang="${lang === "ru" ? "en" : "ru"}">${say.other}</a></p></div>`
      : `<div class="tools"><p class="count" role="status">${amount(hits.length)}</p>${kinds.length > 1 ? `<div class="groups" role="group" aria-label="${say.filter}">${chip("", say.all, hits.length)}${kinds.map(key => chip(key, engine.groups[key], counts[key])).join("")}</div>` : ""}
        ${fixed.length ? `<p class="word">${fixed.map(x => fill(say.fixed, `<b>${esc(x[1])}</b>`)).join(" ")}</p>` : ""}${part ? `<p class="word">${say.part}</p>` : ""}</div>
        <ol>${found.slice(0, shown).map(row).join("")}</ol>${found.length > shown ? `<button type="button" class="more">${fill(say.more, Math.min(STEP, found.length - shown))}</button>` : ""}`;
  }

  function search(){
    const query = input.value;
    if(!/[\p{L}\p{N}]/u.test(query)){ answer = null; hint(); return; }
    if(!engine){ body.innerHTML = `<p class="hint" role="status">${say.wait}</p>`; return; }
    answer = engine.find(query);
    if(group && !answer.hits.some(x => x.doc.group === group)) group = "";
    paint();
  }

  /* ── адрес ── */
  function address(query){ return location.pathname + (query ? "?q=" + encodeURIComponent(query) : "") + location.hash; }
  function remember(){
    const query = box.open ? input.value.trim() : "";
    history.replaceState(query ? {search:{group, shown, top:box.scrollTop}} : null, "", address(query));
  }

  function open(query, state){
    if(query !== undefined) input.value = query;
    group = state && state.group || ""; shown = state && state.shown || STEP;
    if(!box.open) box.showModal();
    input.focus(); if(query === undefined) input.select();
    search();
    load().then(() => { search(); if(state) box.scrollTop = state.top; }, () => { body.innerHTML = `<p class="hint" role="status">${say.fail}</p>`; });
  }
  function shut(){ clearTimeout(timer); box.close(); remember(); }

  input.addEventListener("input", () => {
    group = ""; shown = STEP; search(); box.scrollTop = 0;
    clearTimeout(timer); timer = setTimeout(remember, 600);
  });
  root.querySelector("form").addEventListener("submit", e => {   // на телефоне прячем клавиатуру, на компьютере идём к первой находке
    e.preventDefault();
    const first = root.querySelector("h3 a");
    if(matchMedia("(pointer:coarse)").matches) input.blur(); else if(first) first.focus();
  });
  root.querySelector(".shut").addEventListener("click", shut);
  box.addEventListener("cancel", e => { e.preventDefault(); shut(); });
  box.addEventListener("click", e => {
    if(e.target === box) return shut();   // щелчок мимо листа
    const button = e.target.closest("button"), link = e.target.closest("a");
    if(button && button.dataset.try){ input.value = button.dataset.try; input.dispatchEvent(new Event("input")); input.focus(); }
    else if(button && button.dataset.group !== undefined){ group = button.dataset.group; shown = STEP; paint(); root.querySelector("[aria-pressed=true]").focus(); }
    else if(button && button.className === "more"){ const n = shown; shown += STEP; paint(); root.querySelectorAll("h3 a")[n].focus(); }
    else if(link && !e.ctrlKey && !e.metaKey && !e.shiftKey){
      remember();   // «Назад» вернёт сюда же
      if(link.pathname !== location.pathname || !link.hash) return;
      e.preventDefault(); box.close();
      history.pushState(null, "", location.pathname);
      location.replace(link.hash);
    }
  });
  box.addEventListener("keydown", e => {   // стрелками по находкам
    if(e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = [...root.querySelectorAll("h3 a")], now = links.indexOf(root.activeElement), next = now + (e.key === "ArrowDown" ? 1 : -1);
    if(!links.length || now < 0 && e.key === "ArrowUp") return;
    e.preventDefault();
    (links[next] || (next < 0 ? input : links[now])).focus();
  });

  addEventListener("keydown", e => {
    const at = e.composedPath()[0], typing = /^(INPUT|TEXTAREA|SELECT)$/.test(at.tagName) || at.isContentEditable;
    if(e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey || (e.ctrlKey || e.metaKey) && e.code === "KeyK"){ e.preventDefault(); open(); }
  });
  function fromAddress(state){
    const query = new URLSearchParams(location.search).get("q");
    if(query) open(query, state && state.search); else if(box.open) box.close();
  }
  addEventListener("popstate", e => fromAddress(e.state));

  const bar = document.getElementById("bar"), button = (bar && bar.shadowRoot || document).querySelector(".find");
  button.addEventListener("click", () => {
    if(bar) bar.shadowRoot.querySelectorAll("details[open]").forEach(x => { x.open = false; });
    open();
  });
  button.addEventListener("pointerenter", () => load().catch(() => {}), {once:true});   // пока рука тянется к кнопке, указатель уже едет
  fromAddress(history.state);
})();
})();
