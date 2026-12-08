"use strict";

const { rules, groups } = window.mkCatalog;
const byId = (id) => document.getElementById(id);
const filters = ["query", "category", "compatibility", "risk", "availability"].map(byId);
const [query, category, compatibility, risk, availability] = filters;
const cards = byId("cards");
const detail = byId("detail");
const body = byId("detail-body");
let lastOpened = null;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function link(label, href, className) {
  const anchor = element("a", label, className);
  anchor.href = href;
  return anchor;
}

function listLinks(sources) {
  const list = element("ul");
  for (const source of sources) {
    const item = element("li");
    item.append(link(source.label, source.url));
    if (source.note) item.append(document.createTextNode(" · " + source.note));
    list.append(item);
  }
  return list;
}

const riskLabels = { low: "낮음", medium: "보통", high: "높음", unknown: "미평가", info: "자료" };

function addOptions(select, entries) {
  for (const [value, label] of entries) select.add(new Option(label, value));
}
addOptions(category, [...new Set(rules.map((rule) => rule.category))].map((value) => [value, value]));
addOptions(compatibility, [...new Set(rules.map((rule) => rule.compatibility))].map((value) => [value, value]));
addOptions(risk, Object.entries(riskLabels));

for (const [label, count] of [
  ["통합 카탈로그 항목", rules.length],
  ["다운로드 제공", rules.filter((item) => item.code).length],
  ["Inventor 2021 실행 검증", rules.filter((item) => item.runtime?.verified).length]
]) {
  const metric = element("div");
  metric.append(element("dt", label), element("dd", String(count)));
  byId("metrics").append(metric);
}
for (const group of groups) {
  const expandable = element("details");
  expandable.append(element("summary", group.title + " · " + group.links.length), listLinks(group.links));
  byId("source-groups").append(expandable);
}

function openRule(rule, trigger) {
  lastOpened = trigger;
  byId("detail-title").textContent = rule.title;
  body.replaceChildren(element("p", rule.summary));
  const facts = element("dl", "", "facts");
  for (const [label, info] of [
    ["분류", rule.category],
    ["2021 정적 검토", rule.compatibility + " · " + rule.review],
    ["실제 실행", rule.runtime?.detail || "미실행"],
    ["위험도", riskLabels[rule.risk] + " · " + rule.impact],
    ["라이선스", rule.license]
  ]) facts.append(element("dt", label), element("dd", info));
  body.append(facts, element("h3", "원문과 참고 자료"), listLinks(rule.sources));
  if (rule.code) {
    const actions = element("div", "", "actions");
    const preview = element("button", "코드 보기", "button");
    preview.type = "button";
    const download = link("규칙 파일 다운로드", rule.code, "button");
    download.download = rule.code.split("/").at(-1);
    actions.append(preview, download);
    if (rule.notice) actions.append(link("라이선스 원문", rule.notice, "button"));
    const panel = element("div");
    const status = element("p");
    status.setAttribute("role", "status");
    body.append(actions, status, panel);
    preview.addEventListener("click", async () => {
      preview.disabled = true;
      status.textContent = "코드를 읽고 있습니다.";
      try {
        const response = await fetch(rule.code);
        if (!response.ok) throw new Error("Code unavailable");
        const source = await response.text();
        const pre = element("pre", "", "code");
        pre.tabIndex = 0;
        pre.append(element("code", source));
        const copy = element("button", "코드 복사", "button");
        copy.type = "button";
        copy.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(source);
            status.textContent = "코드를 복사했습니다.";
          } catch {
            const range = document.createRange();
            range.selectNodeContents(pre);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            status.textContent = "코드를 선택했습니다. Ctrl+C로 복사할 수 있습니다.";
          }
        });
        panel.replaceChildren(pre, copy);
        status.textContent = "코드 미리보기가 열렸습니다.";
        copy.focus();
      } catch {
        status.textContent = "코드를 읽을 수 없습니다. 파일 다운로드 링크를 이용하세요.";
        preview.disabled = false;
      }
    });
  } else {
    body.append(element("p", "코드는 위의 원문에서 확인할 수 있습니다. 이 사이트는 이 항목의 파일을 제공하지 않습니다."));
  }
  detail.scrollTop = 0;
  detail.showModal();
  byId("close").focus();
}

byId("close").addEventListener("click", () => detail.close());
detail.addEventListener("close", () => lastOpened?.focus());

function render() {
  const terms = query.value.normalize("NFKC").toLocaleLowerCase("ko").trim().split(/\s+/).filter(Boolean);
  const matches = rules.filter((rule) => {
    const haystack = [rule.title, rule.category, rule.summary, rule.review, rule.keywords,
      ...rule.sources.map((source) => source.label)].join(" ").normalize("NFKC").toLocaleLowerCase("ko");
    return terms.every((term) => haystack.includes(term))
      && (!category.value || category.value === rule.category)
      && (!compatibility.value || compatibility.value === rule.compatibility)
      && (!risk.value || risk.value === rule.risk)
      && (!availability.value || (availability.value === "yes") === Boolean(rule.code));
  });
  byId("count").textContent = matches.length + "개 항목";
  const fragment = document.createDocumentFragment();
  for (const rule of matches) {
    const card = element("article", "", "card");
    const badges = element("div", "", "badges");
    badges.append(element("span", rule.category, "badge"), element("span", rule.compatibility, "badge"),
      element("span", riskLabels[rule.risk], "badge " + rule.risk));
    const button = element("button", rule.code ? "상세 및 코드" : "검토 및 원문", "button");
    button.type = "button";
    button.setAttribute("aria-label", rule.title + " " + button.textContent);
    button.addEventListener("click", () => openRule(rule, button));
    card.append(badges, element("h3", rule.title), element("p", rule.summary), button);
    fragment.append(card);
  }
  if (!matches.length) fragment.append(element("p", "조건에 맞는 항목이 없습니다.", "empty"));
  cards.replaceChildren(fragment);
}

for (const filter of filters) filter.addEventListener(filter === query ? "input" : "change", render);
byId("reset").addEventListener("click", () => {
  for (const filter of filters) filter.value = "";
  render();
  query.focus();
});
render();
