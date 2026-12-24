const SAMPLE_TEXT_EN = `Hi, I am Jason Miller (employee_id: EMP-84920).
You can reach me at jason.miller@company.io or +20 101 234 5678.
My National ID is 29905121234567 and my backup IP is 192.168.14.22.
Please send the invoice to 87 Avenida De La Estrella, Madrid.`;

const SAMPLE_TEXT_AR = `مرحباً، يمكنكم التواصل معي عبر البريد jason.miller@company.io أو الهاتف ٠١٠١٢٣٤٥٦٧٨.
الرقم القومي الخاص بي هو ٢٩٩٠٥١٢١٢٣٤٥٦٧ وعنوان الـ IP الاحتياطي هو 192.168.14.22.`;

const I18N = {
  en: {
    lang_btn: "عربي",
    nav_home: "Home",
    nav_tool: "Tool",
    nav_model: "Model",
    footer_text: "DataShield — Personal Data Redaction Tool",
    home_eyebrow: "Redact • Protect • Stay Private",
    home_title: "Detect and redact personal data from text in seconds.",
    home_desc:
      "DataShield combines deterministic pattern matching with a trained machine learning token classifier to mask emails, national IDs, phone numbers, names, addresses, and credentials before text leaves your workflow.",
    home_cta_tool: "Open Redaction Tool",
    home_cta_model: "View Model Metrics",
    home_c1_title: "Hybrid Detection",
    home_c1_desc:
      "Exact Regex rules catch structured identifiers (emails, Egyptian National IDs, cards, IPs), while Logistic Regression + Char TF-IDF handles contextual PII like names, organizations, and addresses.",
    home_c2_title: "Flexible Redaction",
    home_c2_desc:
      "Switch between readable entity tags like [EMAIL] or solid black redaction bars, and toggle individual PII categories on or off live.",
    home_c3_title: "Verified Evaluation",
    home_c3_desc:
      "Trained and benchmarked on a 100k-document PII corpus with transparent Precision, Recall, and F1 scores reported directly from test evaluation.",
    tool_eyebrow: "Interactive Workspace",
    tool_title: "Personal Data Redaction Tool",
    tool_desc: "Paste any text below, choose a masking style, and filter detected PII categories.",
    style_labels: "Labels [EMAIL]",
    style_bars: "Black bars ████",
    style_partial: "Partial (j***@)",
    threshold_label: "ML Confidence Threshold",
    allowlist_label: "Allowlist (Never redact)",
    allowlist_placeholder: "e.g. company.io, DataShield",
    btn_add: "Add",
    btn_upload: "Upload file",
    btn_download_txt: "Download .txt",
    btn_download_pdf: "Export PDF",
    audit_title: "Detection Audit Log",
    th_category: "Category",
    th_detected: "Detected",
    th_replacement: "Replacement",
    th_source: "Source",
    th_confidence: "Confidence",
    th_action: "Action",
    btn_allow: "Allow",
    file_too_large: "File is too large (max 2 MB).",
    file_read_error: "Could not read file as text.",
    btn_sample: "Load sample",
    btn_clear: "Clear",
    btn_redact: "Redact now",
    btn_redacting: "Redacting...",
    panel_input: "Input Text",
    panel_output: "Redacted Output",
    input_placeholder: "Paste text containing emails, phone numbers, national IDs, names, or addresses...",
    output_placeholder: "Redacted output will appear here...",
    btn_copy: "Copy output",
    btn_copied: "Copied!",
    btn_copy_failed: "Copy failed",
    api_error: "Could not connect to DataShield API. Make sure the backend is running.",
    item_one: "item",
    item_many: "items",
    model_loading: "Loading...",
    model_trained: "Trained & Active",
    model_untrained: "Untrained (Regex fallback)",
    model_unavailable: "API Unavailable",
    model_title: "The detection model",
    model_meta_default:
      "Token-level Logistic Regression + Character N-Gram TF-IDF trained on annotated PII documents.",
    step1_title: "Data",
    step1_desc: "100k train & 100k test PII documents across US and international locales.",
    step2_title: "Prepare",
    step2_desc: "Offset-preserving tokenization, span alignment, context windows & char TF-IDF.",
    step3_title: "Train",
    step3_desc: "Multiclass Logistic Regression classifier serialized via joblib.",
    step4_title: "Evaluate",
    step4_desc: "Held-out test Precision, Recall, and F1 computed across PII classes.",
    step5_title: "Connect",
    step5_desc: "Served live via FastAPI and fused with deterministic Regex rules.",
    eval_results: "Evaluation Results",
    metric_precision: "Precision",
    metric_recall: "Recall",
    metric_f1: "F1 Score",
    per_label_title: "Per-Label Breakdown",
    th_label: "Label",
    th_precision: "Precision",
    th_recall: "Recall",
    th_f1: "F1",
    th_support: "Support",
  },
  ar: {
    lang_btn: "EN",
    nav_home: "الرئيسية",
    nav_tool: "الأداة",
    nav_model: "النموذج",
    footer_text: "DataShield — أداة إخفاء البيانات الشخصية",
    home_eyebrow: "إخفاء • حماية • خصوصية",
    home_title: "اكتشف وأخفِ البيانات الشخصية من النصوص في ثوانٍ.",
    home_desc:
      "يجمع DataShield بين قواعد المطابقة الدقيقة (Regex) ونموذج تعلم آلي لتصنيف الرموز وإخفاء البريد الإلكتروني، الرقم القومي، أرقام الهواتف، الأسماء، العناوين، وبيانات الدخول قبل مشاركة النص.",
    home_cta_tool: "افتح أداة الإخفاء",
    home_cta_model: "عرض نتائج النموذج",
    home_c1_title: "كشف هجين ذكي",
    home_c1_desc:
      "قواعد Regex تلتقط المعرّفات المحددة (البريد، الرقم القومي المصري، البطاقات، والـ IP)، بينما يعالج Logistic Regression + Char TF-IDF الأسماء والجهات والعناوين.",
    home_c2_title: "إخفاء مرن",
    home_c2_desc:
      "بدّل بين عرض وسوم واضحة مثل [EMAIL] أو أشرطة سوداء، وتحكم في تفعيل أو إيقاف كل فئة بشكل فوري.",
    home_c3_title: "تقييم موثق",
    home_c3_desc:
      "مدرّب ومقيّم على مجموعة بيانات ضخمة مع عرض شفاف لمقاييس Precision وRecall وF1 مباشرة من الاختبار.",
    tool_eyebrow: "مساحة العمل التفاعلية",
    tool_title: "أداة إخفاء البيانات الشخصية",
    tool_desc: "الصق أي نص بالأسفل، واختر شكل الإخفاء، وتحكم في الفئات المكتشفة.",
    style_labels: "وسوم [EMAIL]",
    style_bars: "أشرطة سوداء ████",
    style_partial: "إخفاء جزئي (j***@)",
    threshold_label: "حساسية نموذج الذكاء الاصطناعي",
    allowlist_label: "قائمة الاستثناءات (لا تُحجب)",
    allowlist_placeholder: "مثال: company.io, DataShield",
    btn_add: "إضافة",
    btn_upload: "رفع ملف",
    btn_download_txt: "تحميل .txt",
    btn_download_pdf: "تصدير PDF",
    audit_title: "سجل التدقيق والعناصر المكتشفة",
    th_category: "الفئة",
    th_detected: "النص المكتشف",
    th_replacement: "الاستبدال",
    th_source: "المصدر",
    th_confidence: "نسبة الثقة",
    th_action: "إجراء",
    btn_allow: "استثناء",
    file_too_large: "حجم الملف كبير جداً (الحد الأقصى 2 ميجابايت).",
    file_read_error: "تعذّر قراءة الملف كنص.",
    btn_sample: "تحميل مثال",
    btn_clear: "مسح",
    btn_redact: "إخفاء الآن",
    btn_redacting: "جاري الإخفاء...",
    panel_input: "النص الأصلي",
    panel_output: "النص بعد الإخفاء",
    input_placeholder: "الصق نصاً يحتوي على بريد إلكتروني، رقم هاتف، رقم قومي، أسماء أو عناوين...",
    output_placeholder: "سيظهر النص بعد الإخفاء هنا...",
    btn_copy: "نسخ النتيجة",
    btn_copied: "تم النسخ!",
    btn_copy_failed: "فشل النسخ",
    api_error: "تعذّر الاتصال بخادم DataShield. تأكد من تشغيل الباك إند.",
    item_one: "عنصر",
    item_many: "عناصر",
    model_loading: "جاري التحميل...",
    model_trained: "مدرّب ويعمل",
    model_untrained: "غير مدرّب (Regex فقط)",
    model_unavailable: "الـ API غير متاح",
    model_title: "نموذج الكشف",
    model_meta_default:
      "نموذج Logistic Regression على مستوى الرموز مع Character N-Gram TF-IDF مدرّب على مستندات PII.",
    step1_title: "البيانات",
    step1_desc: "١٠٠ ألف مستند للتدريب و١٠٠ ألف للاختبار عبر بيانات أمريكية ودولية.",
    step2_title: "التجهيز",
    step2_desc: "تقطيع يحافظ على المواضع، مواءمة النطاقات، نوافذ السياق وChar TF-IDF.",
    step3_title: "التدريب",
    step3_desc: "مصنّف Logistic Regression متعدد الفئات محفوظ بصيغة joblib.",
    step4_title: "التقييم",
    step4_desc: "حساب Precision وRecall وF1 على بيانات الاختبار لكل فئة.",
    step5_title: "الربط",
    step5_desc: "يعمل مباشرة عبر FastAPI مدمجاً مع قواعد Regex الدقيقة.",
    eval_results: "نتائج التقييم",
    metric_precision: "الدقة (Precision)",
    metric_recall: "الاستدعاء (Recall)",
    metric_f1: "مقياس F1",
    per_label_title: "التفاصيل لكل فئة",
    th_label: "الفئة",
    th_precision: "الدقة",
    th_recall: "الاستدعاء",
    th_f1: "F1",
    th_support: "العدد",
  },
};

function loadSavedAllowlist() {
  try {
    const raw = localStorage.getItem("datashield_allowlist");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string" && x.trim()) : [];
  } catch {
    return [];
  }
}

const savedThreshold = parseFloat(localStorage.getItem("datashield_threshold") || "0.55");

const state = {
  lang: localStorage.getItem("datashield_lang") === "en" ? "en" : "ar",
  style: "labels",
  disabledTypes: new Set(),
  allowlist: loadSavedAllowlist(),
  mlThreshold: Number.isFinite(savedThreshold) ? savedThreshold : 0.55,
  lastRedactedText: "",
  lastResponse: null,
  lastTotal: 0,
  loadedFileName: null,
  modelData: null,
  abortController: null,
};

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.en[key] ?? key;
}

function formatTotal(count) {
  return `${count} ${count === 1 ? t("item_one") : t("item_many")}`;
}

function applyLanguage(lang) {
  state.lang = lang === "ar" ? "ar" : "en";
  localStorage.setItem("datashield_lang", state.lang);
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = t("lang_btn");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", t(key));
  });

  const totalEl = document.getElementById("totalFound");
  if (totalEl) totalEl.textContent = formatTotal(state.lastTotal);

  if (state.modelData) {
    renderModelInfo(state.modelData);
  }
  if (state.lastResponse) {
    renderAuditTable(state.lastResponse.entities || []);
  }
}

async function runRedaction() {
  const inputEl = document.getElementById("inputText");
  const outputEl = document.getElementById("outputBox");
  const totalEl = document.getElementById("totalFound");
  const pillsEl = document.getElementById("typePills");
  const redactBtn = document.getElementById("redactBtn");
  const copyBtn = document.getElementById("copyBtn");
  const downloadTxtBtn = document.getElementById("downloadTxtBtn");
  const downloadPdfBtn = document.getElementById("downloadPdfBtn");
  const auditSection = document.getElementById("auditSection");
  if (!inputEl || !outputEl) return;

  const text = inputEl.value;
  if (!text.trim()) {
    if (state.abortController) {
      state.abortController.abort();
      state.abortController = null;
    }
    outputEl.textContent = t("output_placeholder");
    state.lastRedactedText = "";
    state.lastResponse = null;
    state.lastTotal = 0;
    if (copyBtn) copyBtn.disabled = true;
    if (downloadTxtBtn) downloadTxtBtn.disabled = true;
    if (downloadPdfBtn) downloadPdfBtn.disabled = true;
    if (auditSection) auditSection.hidden = true;
    if (totalEl) totalEl.textContent = formatTotal(0);
    if (pillsEl) pillsEl.innerHTML = "";
    return;
  }

  if (state.abortController) {
    state.abortController.abort();
  }
  const controller = new AbortController();
  state.abortController = controller;

  if (redactBtn) {
    redactBtn.disabled = true;
    redactBtn.textContent = t("btn_redacting");
  }

  try {
    const resp = await fetch("/api/redact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        text,
        style: state.style,
        disabled_types: Array.from(state.disabledTypes),
        allowlist: state.allowlist,
        ml_threshold: state.mlThreshold,
      }),
    });
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const data = await resp.json();
    state.lastResponse = data;
    state.lastRedactedText = data.redacted_text || "";
    state.lastTotal = data.total || 0;
    const hasOutput = Boolean(state.lastRedactedText);
    if (copyBtn) copyBtn.disabled = !hasOutput;
    if (downloadTxtBtn) downloadTxtBtn.disabled = !hasOutput;
    if (downloadPdfBtn) downloadPdfBtn.disabled = !hasOutput;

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
      totalEl.textContent = formatTotal(state.lastTotal);
    }

    if (pillsEl) {
      renderPills(pillsEl, data.types || []);
    }
    renderAuditTable(data.entities || []);
  } catch (err) {
    if (err?.name === "AbortError") return;
    outputEl.textContent = t("api_error");
  } finally {
    if (state.abortController === controller) {
      state.abortController = null;
      if (redactBtn) {
        redactBtn.disabled = false;
        redactBtn.textContent = t("btn_redact");
      }
    }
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

    const labelSpan = document.createElement("span");
    labelSpan.textContent = item.label;
    const countSpan = document.createElement("span");
    countSpan.className = "pill-count";
    countSpan.textContent = String(item.count);

    btn.append(labelSpan, countSpan);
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

function saveAllowlist() {
  try {
    localStorage.setItem("datashield_allowlist", JSON.stringify(state.allowlist));
  } catch {
    // Ignore storage quota errors
  }
}

function addAllowlistTerm(term) {
  const cleaned = (term || "").trim();
  if (!cleaned) return;
  const exists = state.allowlist.some((x) => x.toLowerCase() === cleaned.toLowerCase());
  if (!exists) {
    state.allowlist.push(cleaned);
    saveAllowlist();
    renderAllowlistChips();
  }
}

function renderAllowlistChips() {
  const container = document.getElementById("allowlistChips");
  if (!container) return;
  container.innerHTML = "";
  for (const term of state.allowlist) {
    const chip = document.createElement("span");
    chip.className = "chip";
    const textSpan = document.createElement("span");
    textSpan.textContent = term;
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "×";
    removeBtn.setAttribute("aria-label", `Remove ${term}`);
    removeBtn.addEventListener("click", () => {
      state.allowlist = state.allowlist.filter((x) => x !== term);
      saveAllowlist();
      renderAllowlistChips();
      if (document.getElementById("inputText")?.value.trim()) {
        runRedaction();
      }
    });
    chip.append(textSpan, removeBtn);
    container.appendChild(chip);
  }
}

function renderAuditTable(entities) {
  const section = document.getElementById("auditSection");
  const tbody = document.getElementById("auditBody");
  const metaEl = document.getElementById("auditMeta");
  if (!section || !tbody) return;

  if (!entities || entities.length === 0) {
    section.hidden = true;
    tbody.innerHTML = "";
    return;
  }

  section.hidden = false;
  if (metaEl) {
    const regexCount = entities.filter((e) => e.source === "regex").length;
    const mlCount = entities.length - regexCount;
    metaEl.textContent =
      state.lang === "ar"
        ? `Regex: ${regexCount} • ML: ${mlCount}`
        : `Regex: ${regexCount} • ML: ${mlCount}`;
  }

  tbody.innerHTML = "";
  entities.forEach((ent, idx) => {
    const tr = document.createElement("tr");

    const numTd = document.createElement("td");
    numTd.textContent = String(idx + 1);

    const catTd = document.createElement("td");
    const catStrong = document.createElement("strong");
    catStrong.textContent = ent.label;
    catTd.appendChild(catStrong);

    const origTd = document.createElement("td");
    const origCode = document.createElement("code");
    origCode.textContent = ent.text;
    origTd.appendChild(origCode);

    const replTd = document.createElement("td");
    const replCode = document.createElement("code");
    replCode.textContent = ent.replacement;
    replTd.appendChild(replCode);

    const srcTd = document.createElement("td");
    const srcBadge = document.createElement("span");
    srcBadge.className = `source-badge ${ent.source}`;
    srcBadge.textContent = ent.source;
    srcTd.appendChild(srcBadge);

    const confTd = document.createElement("td");
    const pct = Math.round((ent.confidence || 0) * 100);
    const confWrap = document.createElement("span");
    confWrap.className = "conf-wrap";
    const bar = document.createElement("span");
    bar.className = "conf-bar";
    const fill = document.createElement("span");
    fill.className = "conf-fill";
    fill.style.width = `${pct}%`;
    bar.appendChild(fill);
    const pctSpan = document.createElement("span");
    pctSpan.textContent = `${pct}%`;
    confWrap.append(bar, pctSpan);
    confTd.appendChild(confWrap);

    const actionTd = document.createElement("td");
    const allowBtn = document.createElement("button");
    allowBtn.type = "button";
    allowBtn.className = "btn btn-sm";
    allowBtn.textContent = t("btn_allow");
    allowBtn.addEventListener("click", () => {
      addAllowlistTerm(ent.text);
      runRedaction();
    });
    actionTd.appendChild(allowBtn);

    tr.append(numTd, catTd, origTd, replTd, srcTd, confTd, actionTd);
    tbody.appendChild(tr);
  });
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function getRedactedFilename(extOverride) {
  if (!state.loadedFileName) {
    return extOverride === "pdf" ? "datashield_redacted" : "datashield_redacted.txt";
  }
  const dotIdx = state.loadedFileName.lastIndexOf(".");
  const base = dotIdx > 0 ? state.loadedFileName.slice(0, dotIdx) : state.loadedFileName;
  const origExt = dotIdx > 0 ? state.loadedFileName.slice(dotIdx + 1).toLowerCase() : "txt";
  if (extOverride === "pdf") return `${base}_redacted`;
  return `${base}_redacted.${origExt === "csv" ? "csv" : "txt"}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function exportRedactedPdf() {
  if (!state.lastResponse || !state.lastRedactedText) return;

  const isAr = state.lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const title = getRedactedFilename("pdf");
  const heading = isAr ? "تقرير النص بعد الإخفاء — DataShield" : "DataShield — Redacted Output";
  const metaParts = [
    `${isAr ? "التاريخ" : "Date"}: ${new Date().toLocaleString(isAr ? "ar-EG" : "en-US")}`,
    `${isAr ? "العناصر المخفية" : "Redacted items"}: ${state.lastTotal}`,
  ];
  if (state.loadedFileName) {
    metaParts.push(`${isAr ? "الملف" : "File"}: ${escapeHtml(state.loadedFileName)}`);
  }

  const bodyHtml = (state.lastResponse.parts || [])
    .map((part) => {
      const safe = escapeHtml(part.text);
      return part.is_redacted ? `<mark>${safe}</mark>` : safe;
    })
    .join("");

  let frame = document.getElementById("pdfPrintFrame");
  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "pdfPrintFrame";
    frame.style.position = "fixed";
    frame.style.right = "0";
    frame.style.bottom = "0";
    frame.style.width = "0";
    frame.style.height = "0";
    frame.style.border = "0";
    document.body.appendChild(frame);
  }

  const doc = frame.contentWindow.document;
  doc.open();
  doc.write(`<!doctype html>
<html lang="${state.lang}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { margin: 18mm; }
    body {
      font-family: "Segoe UI", Tahoma, Arial, sans-serif;
      color: #14161a;
      margin: 0;
      line-height: 1.65;
      font-size: 13px;
    }
    .header {
      border-bottom: 2px solid #14161a;
      padding-bottom: 10px;
      margin-bottom: 16px;
    }
    .header h1 {
      margin: 0 0 6px;
      font-size: 18px;
    }
    .meta {
      color: #4b5059;
      font-size: 12px;
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .content {
      white-space: pre-wrap;
      word-break: break-word;
      direction: auto;
      background: #fafaf8;
      border: 1px solid #d5d7d2;
      border-radius: 8px;
      padding: 14px;
    }
    mark {
      background: #fef08a;
      color: #14161a;
      padding: 0 3px;
      border-radius: 3px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${escapeHtml(heading)}</h1>
    <div class="meta">${metaParts.map((m) => `<span>${m}</span>`).join("")}</div>
  </div>
  <div class="content">${bodyHtml}</div>
</body>
</html>`);
  doc.close();

  const prevTitle = document.title;
  document.title = title;
  const restoreTitle = () => {
    document.title = prevTitle;
  };
  window.addEventListener("afterprint", restoreTitle, { once: true });
  setTimeout(restoreTitle, 3000);

  frame.contentWindow.focus();
  frame.contentWindow.print();
}

function handleFileLoad(file, inputEl) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    alert(t("file_too_large"));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const content = typeof reader.result === "string" ? reader.result : "";
    inputEl.value = content;
    state.loadedFileName = file.name;
    const badge = document.getElementById("loadedFileName");
    if (badge) {
      badge.textContent = file.name;
      badge.hidden = false;
    }
    runRedaction();
  };
  reader.onerror = () => {
    alert(t("file_read_error"));
  };
  reader.readAsText(file);
}

function initToolPage() {
  const inputEl = document.getElementById("inputText");
  if (!inputEl) return;

  const sampleBtn = document.getElementById("sampleBtn");
  const clearBtn = document.getElementById("clearBtn");
  const redactBtn = document.getElementById("redactBtn");
  const copyBtn = document.getElementById("copyBtn");
  const downloadTxtBtn = document.getElementById("downloadTxtBtn");
  const downloadPdfBtn = document.getElementById("downloadPdfBtn");
  const uploadBtn = document.getElementById("uploadBtn");
  const fileInput = document.getElementById("fileInput");
  const dropZone = document.getElementById("dropZone");
  const thresholdSlider = document.getElementById("thresholdSlider");
  const thresholdValue = document.getElementById("thresholdValue");
  const allowlistInput = document.getElementById("allowlistInput");
  const addAllowlistBtn = document.getElementById("addAllowlistBtn");
  const styleButtons = document.querySelectorAll("[data-style]");

  renderAllowlistChips();
  if (thresholdSlider && thresholdValue) {
    thresholdSlider.value = String(state.mlThreshold);
    thresholdValue.textContent = `${Math.round(state.mlThreshold * 100)}%`;
    thresholdSlider.addEventListener("input", () => {
      state.mlThreshold = parseFloat(thresholdSlider.value);
      thresholdValue.textContent = `${Math.round(state.mlThreshold * 100)}%`;
      localStorage.setItem("datashield_threshold", String(state.mlThreshold));
    });
    thresholdSlider.addEventListener("change", () => {
      if (inputEl.value.trim()) runRedaction();
    });
  }

  const submitAllowlist = () => {
    if (!allowlistInput) return;
    const raw = allowlistInput.value;
    if (!raw.trim()) return;
    raw.split(",").forEach((part) => addAllowlistTerm(part));
    allowlistInput.value = "";
    if (inputEl.value.trim()) runRedaction();
  };

  addAllowlistBtn?.addEventListener("click", submitAllowlist);
  allowlistInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitAllowlist();
    }
  });

  uploadBtn?.addEventListener("click", () => fileInput?.click());
  fileInput?.addEventListener("change", () => {
    if (fileInput.files && fileInput.files[0]) {
      handleFileLoad(fileInput.files[0], inputEl);
      fileInput.value = "";
    }
  });

  if (dropZone) {
    dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZone.classList.add("drag-over");
    });
    dropZone.addEventListener("dragleave", () => {
      dropZone.classList.remove("drag-over");
    });
    dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropZone.classList.remove("drag-over");
      const file = e.dataTransfer?.files?.[0];
      if (file) handleFileLoad(file, inputEl);
    });
  }

  sampleBtn?.addEventListener("click", () => {
    inputEl.value = state.lang === "ar" ? SAMPLE_TEXT_AR : SAMPLE_TEXT_EN;
    state.disabledTypes.clear();
    state.loadedFileName = null;
    state.lastRedactedText = "";
    state.lastResponse = null;
    state.lastTotal = 0;
    const badge = document.getElementById("loadedFileName");
    const outputEl = document.getElementById("outputBox");
    const totalEl = document.getElementById("totalFound");
    const pillsEl = document.getElementById("typePills");
    const auditSection = document.getElementById("auditSection");
    if (badge) badge.hidden = true;
    if (outputEl) outputEl.textContent = t("output_placeholder");
    if (totalEl) totalEl.textContent = formatTotal(0);
    if (pillsEl) pillsEl.innerHTML = "";
    if (auditSection) auditSection.hidden = true;
    if (copyBtn) copyBtn.disabled = true;
    if (downloadTxtBtn) downloadTxtBtn.disabled = true;
    if (downloadPdfBtn) downloadPdfBtn.disabled = true;
  });

  clearBtn?.addEventListener("click", () => {
    inputEl.value = "";
    state.disabledTypes.clear();
    state.loadedFileName = null;
    const badge = document.getElementById("loadedFileName");
    if (badge) badge.hidden = true;
    runRedaction();
  });

  redactBtn?.addEventListener("click", runRedaction);

  inputEl.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      runRedaction();
    }
  });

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
    try {
      await navigator.clipboard.writeText(state.lastRedactedText);
      copyBtn.textContent = t("btn_copied");
      setTimeout(() => {
        copyBtn.textContent = t("btn_copy");
      }, 1400);
    } catch {
      copyBtn.textContent = t("btn_copy_failed");
      setTimeout(() => {
        copyBtn.textContent = t("btn_copy");
      }, 1400);
    }
  });

  downloadTxtBtn?.addEventListener("click", () => {
    if (!state.lastRedactedText) return;
    triggerDownload(
      getRedactedFilename("txt"),
      state.lastRedactedText,
      "text/plain;charset=utf-8"
    );
  });

  downloadPdfBtn?.addEventListener("click", exportRedactedPdf);
}

function renderModelInfo(data) {
  const badgeEl = document.getElementById("modelStatusBadge");
  if (!badgeEl) return;

  const isTrained = data.status === "trained";
  badgeEl.textContent = isTrained ? t("model_trained") : t("model_untrained");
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
    const docs = data.dataset.test_rows_used.toLocaleString();
    const toks = data.dataset.test_tokens.toLocaleString();
    metaEl.textContent =
      state.lang === "ar"
        ? `${data.model_name} • تم التقييم على ${docs} مستند اختبار (${toks} رمز).`
        : `${data.model_name} • Evaluated on ${docs} held-out test documents (${toks} tokens).`;
  }

  if (tbody) {
    tbody.innerHTML = "";
    for (const row of data.per_label || []) {
      const tr = document.createElement("tr");
      const labelTd = document.createElement("td");
      const strong = document.createElement("strong");
      strong.textContent = row.label;
      labelTd.appendChild(strong);
      tr.appendChild(labelTd);

      const cells = [
        `${(row.precision * 100).toFixed(1)}%`,
        `${(row.recall * 100).toFixed(1)}%`,
        `${(row.f1 * 100).toFixed(1)}%`,
        row.support.toLocaleString(),
      ];
      for (const text of cells) {
        const td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  }
}

async function initModelPage() {
  const badgeEl = document.getElementById("modelStatusBadge");
  if (!badgeEl) return;

  try {
    const resp = await fetch("/api/model-info");
    const data = await resp.json();
    state.modelData = data;
    renderModelInfo(data);
  } catch {
    badgeEl.textContent = t("model_unavailable");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("langToggle");
  langBtn?.addEventListener("click", () => {
    applyLanguage(state.lang === "ar" ? "en" : "ar");
  });

  applyLanguage(state.lang);
  initToolPage();
  initModelPage();
});
