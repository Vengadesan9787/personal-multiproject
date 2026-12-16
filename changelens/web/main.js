import { createChangeLens } from "../src/index.ts";
import "./style.css";

const STORAGE_KEY = "changelens-playground-v1";
const sampleBefore = {
  customer: { name: "Avery Chen", status: "active", tier: "standard" },
  account: { balance: 1250, currency: "USD" },
  permissions: { canTransfer: true, dailyLimit: 500 },
  metadata: { requestId: "req-1001" },
};
const sampleAfter = {
  customer: { name: "Avery Chen", status: "suspended", tier: "premium" },
  account: { balance: 95000, currency: "USD" },
  permissions: { canTransfer: false, dailyLimit: 500 },
  metadata: { requestId: "req-1002" },
};
const sampleDependencies = {
  AccountStatusBanner: ["customer.status"],
  CustomerProfile: ["customer.name", "customer.tier"],
  AccountOverview: ["account.balance", "account.currency"],
  TransferForm: ["permissions.canTransfer", "permissions.dailyLimit"],
  AuditTrail: ["metadata"],
};
const $ = (id) => document.getElementById(id);
const beforeInput = $("before-json");
const afterInput = $("after-json");
const dependenciesInput = $("dependencies-json");
let latestReport = null;
let debounceTimer = null;
let lastAnalysisAt = null;
let currentError = "";
let filters = { changes: "all", changeSearch: "", featureSearch: "" };

function pretty(value) {
  return JSON.stringify(value, null, 2);
}
function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
function displayValue(value) {
  if (value === undefined) return "undefined";
  if (typeof value === "string") return value;
  const serialized = JSON.stringify(value);
  return serialized === undefined ? String(value) : serialized;
}
function parseIgnorePaths() {
  return ($("ignore-paths")?.value ?? "")
    .split(/[\n,]/)
    .map((path) => path.trim())
    .filter(Boolean);
}
function showError(message) {
  currentError = message;
  $("error-box").hidden = false;
  $("error-box").textContent = message;
  $("run-label").textContent = "CHECK INPUT";
  $("run-label").dataset.state = "error";
  $("run-label").classList.add("run-label-error");
}
function clearError() {
  currentError = "";
  $("error-box").hidden = true;
  $("error-box").textContent = "";
  $("run-label").classList.remove("run-label-error");
}
function setStatus(message, state = "ready") {
  $("run-label").textContent = message;
  $("run-label").dataset.state = state;
}

// These controls are created here so the playground's filtering and export UI
// stays in sync with the report without requiring another framework.
function installDynamicControls() {
  const dependencyCard = document.querySelector(".dependency-card");
  if (dependencyCard && !$("ignore-paths")) {
    const ignoreWrap = document.createElement("div");
    ignoreWrap.className = "dynamic-control ignore-control";
    ignoreWrap.innerHTML = `
      <label for="ignore-paths">Ignore paths <span>(optional; comma or newline separated)</span></label>
      <textarea id="ignore-paths" rows="2" spellcheck="false" aria-label="Paths to ignore during comparison">metadata.requestId</textarea>`;
    dependencyCard.append(ignoreWrap);
  }

  const resultsHead = document.querySelector(".results-head");
  if (resultsHead && !$("export-report")) {
    const actions = document.createElement("div");
    actions.className = "dynamic-actions";
    actions.innerHTML = `
      <button id="export-report" class="button button-quiet" type="button" disabled>Export JSON ↓</button>
      <button id="copy-report" class="button button-quiet" type="button" disabled>Copy report</button>`;
    resultsHead.append(actions);
  }

  const changesPanel = document.querySelector(
    ".results-grid .result-panel:first-child .panel-head",
  );
  if (changesPanel && !$("change-search")) {
    const controls = document.createElement("div");
    controls.className = "result-controls";
    controls.innerHTML = `
      <input id="change-search" type="search" placeholder="Search paths or values…" aria-label="Search changes" />
      <select id="change-filter" aria-label="Filter change types">
        <option value="all">All changes</option><option value="updated">Updated</option>
        <option value="added">Added</option><option value="removed">Removed</option>
      </select>`;
    changesPanel.after(controls);
  }

  const featuresPanel = document.querySelector(
    ".results-grid .result-panel:last-child .panel-head",
  );
  if (featuresPanel && !$("feature-search")) {
    const search = document.createElement("div");
    search.className = "result-controls feature-search-control";
    search.innerHTML =
      '<input id="feature-search" type="search" placeholder="Search features or paths…" aria-label="Search impacted features" />';
    featuresPanel.after(search);
  }

  if (!$("dynamic-style")) {
    const style = document.createElement("style");
    style.id = "dynamic-style";
    style.textContent = `
      .dynamic-control{margin-top:14px}.dynamic-control label{display:block;margin-bottom:8px;color:#c8cce0;font-size:11px;font-weight:600}.dynamic-control label span{color:#81899e;font-weight:400}.dynamic-control textarea,.result-controls input,.result-controls select{width:100%;border:1px solid #2b3040;border-radius:7px;background:#121620;color:#cbd3e7;font:11px/1.6 var(--mono);padding:10px;outline:none}.dynamic-control textarea{resize:vertical;min-height:52px}.dynamic-control textarea:focus,.result-controls input:focus,.result-controls select:focus{border-color:#7967c7}.dynamic-actions{display:flex;gap:8px;flex-wrap:wrap}.dynamic-actions .button{white-space:nowrap}.result-controls{display:flex;gap:8px;padding:10px 14px;border-bottom:1px solid #2a3040}.result-controls input{min-width:0;flex:1}.result-controls select{width:auto;max-width:145px}.feature-search-control input{width:100%}.run-label[data-state="working"]{color:#d3c5ff;background:#28213d;border-color:#514276}.run-label[data-state="error"]{color:#ffc4cd;background:#321c25;border-color:#85414f}.run-label[data-state="success"]{color:#7be0b9;background:#17352f;border-color:#28574c}.button:disabled{opacity:.45;cursor:not-allowed}.change-row[hidden],.feature-row[hidden]{display:none}.filter-empty{padding:22px 10px;color:#858da0;text-align:center;font-size:11px}.results-head{flex-wrap:wrap}.result-controls input::placeholder{color:#70798e}@media(max-width:760px){.dynamic-actions{width:100%}.dynamic-actions .button{flex:1}.result-controls{flex-direction:column}.result-controls select{width:100%;max-width:none}}
    `;
    document.head.append(style);
  }
}

function persistInputs() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        before: beforeInput.value,
        after: afterInput.value,
        dependencies: dependenciesInput.value,
        ignorePaths: $("ignore-paths")?.value ?? "metadata.requestId",
      }),
    );
  } catch {
    /* Private browsing or disabled storage should not break the demo. */
  }
}
function restoreInputs() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved) return false;
    if (typeof saved.before === "string") beforeInput.value = saved.before;
    if (typeof saved.after === "string") afterInput.value = saved.after;
    if (typeof saved.dependencies === "string")
      dependenciesInput.value = saved.dependencies;
    if (typeof saved.ignorePaths === "string" && $("ignore-paths"))
      $("ignore-paths").value = saved.ignorePaths;
    return true;
  } catch {
    return false;
  }
}
function loadSample() {
  beforeInput.value = pretty(sampleBefore);
  afterInput.value = pretty(sampleAfter);
  dependenciesInput.value = pretty(sampleDependencies);
  if ($("ignore-paths")) $("ignore-paths").value = "metadata.requestId";
  persistInputs();
  analyze();
}
function parseObjectJson(input, label) {
  let value;
  try {
    value = JSON.parse(input.value);
  } catch (error) {
    throw new Error(
      `${label} contains invalid JSON: ${error instanceof Error ? error.message : "check the syntax"}`,
    );
  }
  if (value === null || typeof value !== "object") {
    throw new Error(`${label} must be a JSON object or array.`);
  }
  return value;
}
function analyze() {
  clearError();
  setStatus("ANALYZING…", "working");
  try {
    const before = parseObjectJson(beforeInput, "Before snapshot");
    const after = parseObjectJson(afterInput, "After snapshot");
    const dependencies = parseObjectJson(
      dependenciesInput,
      "Feature dependencies",
    );
    if (Array.isArray(dependencies)) {
      throw new Error(
        "Feature dependencies must be an object: each key is a feature name and each value is an array of dot-path strings.",
      );
    }
    for (const [feature, paths] of Object.entries(dependencies)) {
      if (!feature.trim()) throw new Error("Feature names cannot be empty.");
      if (
        !Array.isArray(paths) ||
        !paths.every((path) => typeof path === "string" && path.trim())
      ) {
        throw new Error(
          `Dependencies for "${feature}" must be an array of non-empty path strings.`,
        );
      }
    }
    const lens = createChangeLens({ ignore: parseIgnorePaths() });
    lens.track("snapshot", before);
    for (const [feature, paths] of Object.entries(dependencies))
      lens.registerFeature(feature, paths);
    latestReport = lens.analyze("snapshot", after);
    lastAnalysisAt = new Date();
    renderReport(latestReport);
    clearError();
    setStatus(
      `UPDATED ${lastAnalysisAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`,
      "success",
    );
    $("export-report").disabled = false;
    $("copy-report").disabled = false;
    persistInputs();
  } catch (error) {
    latestReport = null;
    $("export-report").disabled = true;
    $("copy-report").disabled = true;
    showError(
      error instanceof Error
        ? error.message
        : "Unable to analyze these snapshots. Check your JSON.",
    );
  }
}
function scheduleAnalyze() {
  setStatus("UNSAVED CHANGES…", "working");
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(analyze, 350);
}
function renderReport(report) {
  const added = report.changes.filter(
    (change) => change.type === "added",
  ).length;
  const removed = report.changes.filter(
    (change) => change.type === "removed",
  ).length;
  $("metric-total").textContent = report.changes.length;
  $("metric-impacted").textContent = report.affectedFeatures.length;
  $("metric-structural").textContent = `${added} / ${removed}`;
  $("change-count").textContent = report.changes.length;
  $("feature-count").textContent = report.affectedFeatures.length;
  renderChanges(report.changes);
  renderFeatures(report.affectedFeatures);
}
function renderChanges(changes) {
  const filtered = changes.filter((change) => {
    const typeMatches =
      filters.changes === "all" || change.type === filters.changes;
    const haystack =
      `${change.path} ${displayValue(change.before)} ${displayValue(change.after)}`.toLowerCase();
    return typeMatches && haystack.includes(filters.changeSearch.toLowerCase());
  });
  if (!filtered.length) {
    const message = changes.length
      ? "No changes match the current filters."
      : "The snapshots are identical for the fields being tracked.";
    $("changes-list").innerHTML =
      `<div class="filter-empty">${escapeHtml(message)}</div>`;
    return;
  }
  $("changes-list").innerHTML = filtered
    .map(
      (change) => `
    <article class="change-row">
      <div class="change-top"><code>${escapeHtml(change.path || "(root)")}</code><span class="type-badge type-${escapeHtml(change.type)}">${escapeHtml(change.type)}</span></div>
      <div class="value-diff"><div class="value-box old-value"><span>BEFORE</span><code>${escapeHtml(displayValue(change.before))}</code></div><span class="value-arrow">→</span><div class="value-box new-value"><span>AFTER</span><code>${escapeHtml(displayValue(change.after))}</code></div></div>
    </article>`,
    )
    .join("");
}
function renderFeatures(features) {
  const filtered = features.filter((impact) =>
    `${impact.feature} ${impact.matchedPaths.join(" ")}`
      .toLowerCase()
      .includes(filters.featureSearch.toLowerCase()),
  );
  $("features-list").innerHTML = filtered.length
    ? filtered
        .map(
          (impact) => `
    <article class="feature-row"><div class="feature-icon">◈</div><div class="feature-content"><strong>${escapeHtml(impact.feature)}</strong><span>${impact.matchedPaths.length} matched ${impact.matchedPaths.length === 1 ? "path" : "paths"}</span><div class="matched-paths">${impact.matchedPaths.map((path) => `<code>${escapeHtml(path)}</code>`).join("")}</div></div><span class="impact-indicator">IMPACTED</span></article>`,
        )
        .join("")
    : `<div class="filter-empty">${features.length ? "No impacted features match your search." : "No registered feature depends on the changed paths."}</div>`;
}
function downloadReport() {
  if (!latestReport) return;
  const payload = {
    tool: "ChangeLens",
    generatedAt: new Date().toISOString(),
    ignoredPaths: parseIgnorePaths(),
    summary: {
      totalChanges: latestReport.changes.length,
      added: latestReport.changes.filter((change) => change.type === "added")
        .length,
      removed: latestReport.changes.filter(
        (change) => change.type === "removed",
      ).length,
      updated: latestReport.changes.filter(
        (change) => change.type === "updated",
      ).length,
      impactedFeatures: latestReport.affectedFeatures.length,
    },
    ...latestReport,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `changelens-report-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
async function copyReport() {
  if (!latestReport) return;
  try {
    await navigator.clipboard.writeText(JSON.stringify(latestReport, null, 2));
    $("copy-report").textContent = "Copied ✓";
    setTimeout(() => {
      if ($("copy-report")) $("copy-report").textContent = "Copy report";
    }, 1400);
  } catch {
    showError("Clipboard access is unavailable. Use Export JSON instead.");
  }
}

installDynamicControls();
$("compare-button").addEventListener("click", analyze);
$("load-sample").addEventListener("click", loadSample);
$("export-report").addEventListener("click", downloadReport);
$("copy-report").addEventListener("click", copyReport);
for (const input of [
  beforeInput,
  afterInput,
  dependenciesInput,
  $("ignore-paths"),
]) {
  input.addEventListener("input", scheduleAnalyze);
}
$("change-search").addEventListener("input", (event) => {
  filters.changeSearch = event.target.value;
  if (latestReport) renderChanges(latestReport.changes);
});
$("change-filter").addEventListener("change", (event) => {
  filters.changes = event.target.value;
  if (latestReport) renderChanges(latestReport.changes);
});
$("feature-search").addEventListener("input", (event) => {
  filters.featureSearch = event.target.value;
  if (latestReport) renderFeatures(latestReport.affectedFeatures);
});

if (!restoreInputs()) loadSample();
else {
  // A fresh report is always calculated from the restored editor contents.
  analyze();
}
