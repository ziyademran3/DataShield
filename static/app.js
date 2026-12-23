const SAMPLE_TEXT = `Hi, I am Jason Miller (employee_id: EMP-84920).
You can reach me at jason.miller@company.io or +20 101 234 5678.
My National ID is 29905121234567 and my backup IP is 192.168.14.22.
Please send the invoice to 87 Avenida De La Estrella, Madrid.`;

const state = {
  style: "labels",
  disabledTypes: new Set(),
  lastRedactedText: "",
};

async function runRedaction() {
  const inputEl = document.getElementById("inputText");
  const outputEl = document.getElementById("outputBox");
  const totalEl = document.getElementById("totalFound");
  const pillsEl = document.getElementById("typePills");
  if (!inputEl || !outputEl) return;

  const text = inputEl.value;
  if (!text.trim()) {
    outputEl.textContent = "Redacted output will appear here...";
    state.lastRedactedText = "";
    if (totalEl) totalEl.textContent = "0 items";
    if (pillsEl) pillsEl.innerHTML = "";
    return;
  }

  try {
    const resp = await fetch("/api/redact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        style: state.style,
        disabled_types: Array.from(state.disabledTypes),
      }),
    });
    const data = await resp.json();
    state.lastRedactedText = data.redacted_text || "";

    outputEl.innerHTML = "";
    for (const part of data.parts || []) {
      if (part.is_redacted) {
        const mark = document.createElement("mark");
        mark.className = "pii-mark";
        mark.textContent = part.text;
        mark.title = `${part.label} (${part.source})`;
        outputEl.appendChild(mark);
      } else {
        outputEl.appendChild(document.createTextNode(part.text));
      }
    }

    if (totalEl) {
      totalEl.textContent = `${data.total} ${data.total === 1 ? "item" : "items"}`;
    }

    if (pillsEl) {
      renderPills(pillsEl, data.types || []);
    }
  } catch (err) {
    outputEl.textContent = "Could not connect to DataShield API. Make sure the backend is running.";
  }
}

function renderPills(container, activeTypes) {
  const seen = new Map();
  for (const item of activeTypes) {
    seen.set(item.type, item);
  }
  for (const disabledType of state.disabledTypes) {
    if (!seen.has(disabledType)) {
      seen.set(disabledType, {
        type: disabledType,
        label: disabledType.toUpperCase().replace("_", " "),
        count: 0,
      });
    }
  }

  container.innerHTML = "";
  for (const item of seen.values()) {
    const btn = document.createElement("button");
    btn.type = "button";
    const isDisabled = state.disabledTypes.has(item.type);
    btn.className = `pill${isDisabled ? " disabled" : ""}`;
    btn.innerHTML = `<span>${item.label}</span><span class="pill-count">${item.count}</span>`;
    btn.addEventListener("click", () => {
      if (state.disabledTypes.has(item.type)) {
        state.disabledTypes.delete(item.type);
      } else {
        state.disabledTypes.add(item.type);
      }
      runRedaction();
    });
    container.appendChild(btn);
  }
}

function initToolPage() {
  const inputEl = document.getElementById("inputText");
  if (!inputEl) return;

  const sampleBtn = document.getElementById("sampleBtn");
  const clearBtn = document.getElementById("clearBtn");
  const redactBtn = document.getElementById("redactBtn");
  const copyBtn = document.getElementById("copyBtn");
  const styleButtons = document.querySelectorAll("[data-style]");

  sampleBtn?.addEventListener("click", () => {
    inputEl.value = SAMPLE_TEXT;
    state.disabledTypes.clear();
    runRedaction();
  });

  clearBtn?.addEventListener("click", () => {
    inputEl.value = "";
    state.disabledTypes.clear();
    runRedaction();
  });

  redactBtn?.addEventListener("click", runRedaction);

  styleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      styleButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.style = btn.getAttribute("data-style") || "labels";
      runRedaction();
    });
  });

  copyBtn?.addEventListener("click", async () => {
    if (!state.lastRedactedText) return;
    await navigator.clipboard.writeText(state.lastRedactedText);
    const old = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = old;
    }, 1400);
  });
}

async function initModelPage() {
  const badgeEl = document.getElementById("modelStatusBadge");
  if (!badgeEl) return;

  try {
    const resp = await fetch("/api/model-info");
    const data = await resp.json();

    const isTrained = data.status === "trained";
    badgeEl.textContent = isTrained ? "Trained & Active" : "Untrained (Regex fallback)";
    badgeEl.className = `status-badge${isTrained ? " trained" : ""}`;

    const precEl = document.getElementById("metricPrecision");
    const recEl = document.getElementById("metricRecall");
    const f1El = document.getElementById("metricF1");
    const metaEl = document.getElementById("modelMetaText");
    const tbody = document.getElementById("perLabelBody");

    const fmt = (val) => (typeof val === "number" ? `${(val * 100).toFixed(1)}%` : "—");
    if (precEl) precEl.textContent = fmt(data.overall?.precision);
    if (recEl) recEl.textContent = fmt(data.overall?.recall);
    if (f1El) f1El.textContent = fmt(data.overall?.f1);

    if (metaEl && data.dataset?.test_rows_used) {
      metaEl.textContent = `${data.model_name} • Evaluated on ${data.dataset.test_rows_used.toLocaleString()} held-out test documents (${data.dataset.test_tokens.toLocaleString()} tokens).`;
    }

    if (tbody) {
      tbody.innerHTML = "";
      for (const row of data.per_label || []) {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${row.label}</strong></td>
          <td>${(row.precision * 100).toFixed(1)}%</td>
          <td>${(row.recall * 100).toFixed(1)}%</td>
          <td>${(row.f1 * 100).toFixed(1)}%</td>
          <td>${row.support.toLocaleString()}</td>
        `;
        tbody.appendChild(tr);
      }
    }
  } catch (err) {
    badgeEl.textContent = "API Unavailable";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initToolPage();
  initModelPage();
});
