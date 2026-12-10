"use strict";

const { name, author, bio, categories, posts } = window.blog;
const find = (id) => document.getElementById(id);
const articlePath = (id) => "#post/" + encodeURIComponent(id);
const categoryPath = (id) => id ? "#archive/" + encodeURIComponent(id) : "#archive";
const orderedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
const search = find("search");
const detail = find("detail");
const filters = find("filters");
let category = "";

function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}

function link(label, href, className) {
  const element = node("a", className, label);
  element.href = href;
  return element;
}

function metadata(post) {
  const meta = node("div", "meta");
  const date = node("time", "", post.date.replaceAll("-", "."));
  date.dateTime = post.date;
  meta.append(node("span", "chip", categories[post.category]), date);
  if (post.sample) meta.append(node("span", "", "示例文章"));
  return meta;
}

function renderList() {
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.category === category));
  }
  const query = search.value.trim().toLocaleLowerCase();
  const matching = orderedPosts.filter((post) => {
    const words = [post.title, post.summary, categories[post.category], ...post.tags];
    return (!category || post.category === category) && words.join(" ").toLocaleLowerCase().includes(query);
  });
  const items = matching.map((post) => {
    const card = link(undefined, articlePath(post.id), "post");
    card.append(metadata(post), node("h3", "", post.title), node("p", "", post.summary));
    return card;
  });
  find("posts").replaceChildren(...(items.length ? items : [node("p", "panel empty", "没有找到文章。试试其他关键词或分类。")]));
  find("results").textContent = `显示 ${matching.length} 篇文章`;
}

function renderPost(post) {
  const heading = node("h1", "", post.title);
  const article = node("article");
  const meta = metadata(post);
  post.tags.forEach((tag) => meta.append(node("span", "", tag)));
  article.append(heading, meta, node("p", "summary", post.summary));
  for (const block of post.body) {
    if (typeof block === "string") article.append(node("p", "", block));
    else if (block.heading) article.append(node("h2", "", block.heading));
    else if (block.formula) article.append(node("pre", "", block.formula));
    else if (block.code) {
      const pre = node("pre");
      pre.append(node("code", "", block.code));
      article.append(pre);
    }
  }
  detail.replaceChildren(link("返回文章归档", categoryPath(post.category)), article);
  return heading;
}

function renderRoute(focus) {
  const [page = "", slug = ""] = location.hash.slice(1).split("/");
  let id;
  try { id = decodeURIComponent(slug); } catch { id = ""; }
  const post = page === "post" && posts.find((item) => item.id === id);
  const home = page === "" || page === "home" || page === "main";
  const listing = home || page === "archive";
  find("hero").hidden = !home;
  find("feed").hidden = !listing;
  detail.hidden = listing;
  const nav = home ? "home" : page === "about" ? "about" : "archive";
  document.querySelectorAll("[data-nav]").forEach((item) => {
    if (item.dataset.nav === nav) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  let heading;
  if (listing) {
    category = !home && Object.hasOwn(categories, id) ? id : "";
    search.value = "";
    heading = find("feed-title");
    heading.textContent = home ? "最新文章" : "文章归档";
    renderList();
  } else if (post) {
    heading = renderPost(post);
  } else if (page === "about") {
    heading = node("h1", "", "关于我");
    detail.replaceChildren(heading, node("p", "", bio), link("浏览文章归档", "#archive"));
  } else {
    heading = node("h1", "", "页面未找到");
    detail.replaceChildren(heading, link("返回首页", "#home"));
  }
  document.title = home ? name : `${heading.textContent} · ${name}`;
  if (focus) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

document.querySelectorAll("[data-name]").forEach((item) => { item.textContent = name; });
find("author").textContent = author;
find("bio").textContent = bio;
for (const [id, label] of [["", "全部"], ...Object.entries(categories)]) {
  const button = node("button", "", label);
  button.type = "button";
  button.dataset.category = id;
  button.addEventListener("click", () => {
    category = id;
    renderList();
  });
  filters.append(button);
  if (id) {
    const topic = link(undefined, categoryPath(id), "topic");
    topic.append(node("span", "", label), node("span", "", posts.filter((post) => post.category === id).length));
    find("topics").append(topic);
  }
}
search.addEventListener("input", renderList);
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  find("main").focus();
});
window.addEventListener("hashchange", () => renderRoute(true));
renderRoute(false);

const theme = find("theme");
const prefersDark = matchMedia("(prefers-color-scheme: dark)");
let chosenTheme;
try { chosenTheme = localStorage.getItem("notebook-theme"); } catch {}
function applyTheme() {
  const dark = chosenTheme ? chosenTheme === "dark" : prefersDark.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.textContent = dark ? "☀" : "☾";
  theme.setAttribute("aria-pressed", String(dark));
}
theme.addEventListener("click", () => {
  chosenTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("notebook-theme", chosenTheme); } catch {}
  applyTheme();
});
prefersDark.addEventListener("change", applyTheme);
applyTheme();

const surface = find("surface");
function drawSurface() {
  const { width, height } = surface.getBoundingClientRect();
  const ctx = surface.getContext("2d");
  if (!width || !height || !ctx) return;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  surface.width = width * ratio;
  surface.height = height * ratio;
  ctx.scale(ratio, ratio);
  const size = Math.min(width / 23, height / 11.7);
  const gradient = ctx.createLinearGradient(width * .18, height, width * .88, 0);
  gradient.addColorStop(0, "#5b74ff40");
  gradient.addColorStop(.47, "#768cff");
  gradient.addColorStop(1, "#9bf2ff");
  ctx.strokeStyle = gradient;
  ctx.lineWidth = .9;
  for (const transpose of [false, true]) {
    for (let line = -8; line <= 8; line += .4) {
      ctx.beginPath();
      for (let point = -64; point <= 64; point++) {
        const t = point / 8;
        const x = transpose ? t : line;
        const y = transpose ? line : t;
        const r = Math.hypot(x, y);
        const z = r < .0001 ? 1 : Math.sin(r) / r;
        const px = width * .54 + (x - y) * .69 * size;
        const py = height * .58 + (x + y) * .26 * size - z * size * 5.6;
        if (point === -64) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }
}
new ResizeObserver(drawSurface).observe(surface);
