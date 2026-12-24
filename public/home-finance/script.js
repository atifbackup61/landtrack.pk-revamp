/* ===== CONFIG — set your landtrack.pk form handler URL here =====
   Example: "https://landtrack.pk/api/loantrack-lead.php"
   The page POSTs JSON: { form: "homebuyer" | "partnership", data: {...} } */
var SUBMIT_URL = "send.php";

/* ===== Helpers ===== */
function $(id) { return document.getElementById(id); }
function fmtPKR(n) { return "PKR " + Math.round(n).toLocaleString("en-PK"); }
function parseNum(s) { var n = parseFloat(String(s).replace(/[^0-9.]/g, "")); return isFinite(n) ? n : NaN; }
function lakhCrore(n) {
  if (!isFinite(n) || n <= 0) return "";
  if (n >= 10000000) return "≈ " + (n / 10000000).toFixed(2).replace(/\.?0+$/, "") + " crore";
  if (n >= 100000) return "≈ " + (n / 100000).toFixed(2).replace(/\.?0+$/, "") + " lakh";
  return "";
}
function track(name) { if (window.gtag) window.gtag("event", name); } // no personal/financial data sent

/* ===== Calculation logic (as per spec) ===== */
function monthlyPayment(F, R, years) {
  var n = years * 12, r = R / 1200;
  if (!(F > 0) || !(n > 0)) return 0;
  if (r === 0) return F / n;
  var p = Math.pow(1 + r, n);
  return F * r * p / (p - 1);
}
function financingFromPayment(M, R, years) {
  var n = years * 12, r = R / 1200;
  if (!(M > 0) || !(n > 0)) return 0;
  if (r === 0) return M * n;
  return M * (1 - Math.pow(1 + r, -n)) / r;
}

/* ===== Mobile menu ===== */
$("menuBtn").addEventListener("click", function () {
  var open = $("navLinks").classList.toggle("open");
  this.setAttribute("aria-expanded", open);
});
document.querySelectorAll("#navLinks a").forEach(function (a) {
  a.addEventListener("click", function () { $("navLinks").classList.remove("open"); });
});

/* ===== Calculator tabs ===== */
document.querySelectorAll(".tab").forEach(function (t) {
  t.addEventListener("click", function () {
    document.querySelectorAll(".tab").forEach(function (x) { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
    t.classList.add("active"); t.setAttribute("aria-selected", "true");
    $("modePayment").classList.toggle("hidden", t.dataset.mode !== "payment");
    $("modeBudget").classList.toggle("hidden", t.dataset.mode !== "budget");
  });
});

/* ===== Slider <-> input sync ===== */
function link(rangeId, numId, isMoney, onChange) {
  var range = $(rangeId), num = $(numId);
  function show(v) { num.value = isMoney ? Math.round(v).toLocaleString("en-PK") : v; }
  show(range.value);
  range.addEventListener("input", function () { show(range.value); onChange(); });
  num.addEventListener("input", function () {
    var v = parseNum(num.value);
    if (isFinite(v)) range.value = v;
    onChange();
  });
  num.addEventListener("blur", function () { var v = parseNum(num.value); if (isFinite(v)) show(v); });
  return function () { return parseNum(num.value); };
}

/* ----- Mode 1: Monthly payment ----- */
var calcStarted = false, lastEstimate = null;
var getPV = link("pv", "pvNum", true, calcPayment);
var getTN = link("tn", "tnNum", false, calcPayment);
var getRT = link("rt", "rtNum", false, calcPayment);

var eqUnit = "pct", eqPct = 20;
$("eqNum").value = 20;
$("eq").addEventListener("input", function () { eqPct = +this.value; showEq(); calcPayment(); });
$("eqNum").addEventListener("input", function () {
  var v = parseNum(this.value), P = getPV();
  if (!isFinite(v)) { eqPct = NaN; calcPayment(); return; }
  eqPct = eqUnit === "pct" ? v : (P > 0 ? v / P * 100 : NaN);
  if (isFinite(eqPct)) $("eq").value = eqPct;
  calcPayment();
});
document.querySelectorAll("[data-equnit]").forEach(function (b) {
  b.addEventListener("click", function () {
    document.querySelectorAll("[data-equnit]").forEach(function (x) { x.classList.remove("active"); });
    b.classList.add("active"); eqUnit = b.dataset.equnit; showEq();
  });
});
function showEq() {
  var P = getPV();
  $("eqNum").value = eqUnit === "pct" ? +eqPct.toFixed(2) : Math.round(P * eqPct / 100).toLocaleString("en-PK");
}

function calcPayment() {
  if (!calcStarted) { calcStarted = true; track("calculator_started"); }
  var P = getPV(), pct = eqPct, years = getTN(), R = getRT(), err = "";
  $("pvWords").textContent = lakhCrore(P);
  if (!(P > 0)) err = "Please enter a valid property value.";
  else if (P > 1000000000) err = "Property value exceeds the supported limit.";
  else if (!(pct >= 0) || pct > 100) err = "Initial equity must be between 0% and 100% of the property value.";
  else if (pct >= 100) err = "Initial equity covers the full property value — no financing required.";
  else if (!(years >= 1 && years <= 30) || years % 1 !== 0) err = "Please enter a valid tenure in whole years (5–25 typical).";
  else if (!(R >= 0 && R <= 25)) err = "Please enter a rate between 0% and 25%.";
  $("payErr").textContent = err;

  var D = P * pct / 100;
  $("eqInfo").textContent = (P > 0 && pct >= 0) ? fmtPKR(D) + " (" + (+pct.toFixed(2)) + "%)" : "";
  if (err) { $("rMonthly").textContent = "—"; lastEstimate = null; return; }

  var F = P - D, M = monthlyPayment(F, R, years), T = M * years * 12, C = T - F;
  $("rMonthly").textContent = fmtPKR(M);
  $("rPv").textContent = fmtPKR(P);
  $("rEq").textContent = fmtPKR(D);
  $("rFin").textContent = fmtPKR(F);
  $("rTn").textContent = years + " years";
  $("rTotal").textContent = fmtPKR(T);
  $("rCost").textContent = fmtPKR(C);
  $("barEq").style.width = pct + "%";
  $("barFin").style.width = (100 - pct) + "%";
  buildSchedule(F, R, years, M);
  lastEstimate = { property: P, equity: D, financing: F, monthly: M, tenure: years, rate: R, preference: $("pref").value };
}
$("pref").addEventListener("change", calcPayment);

function buildSchedule(F, R, years, M) {
  var r = R / 1200, bal = F, rows = "";
  for (var y = 1; y <= years; y++) {
    var pr = 0, cost = 0;
    for (var m = 0; m < 12; m++) { var c = bal * r; var p = M - c; cost += c; pr += p; bal -= p; }
    rows += "<tr><td>" + y + "</td><td>" + Math.round(pr).toLocaleString("en-PK") + "</td><td>" + Math.round(cost).toLocaleString("en-PK") + "</td><td>" + Math.max(0, Math.round(bal)).toLocaleString("en-PK") + "</td></tr>";
  }
  document.querySelector("#schedule tbody").innerHTML = rows;
}

$("copyEst").addEventListener("click", function () {
  if (!lastEstimate) return;
  var e = lastEstimate;
  var txt = "LoanTrack illustrative estimate\nProperty value: " + fmtPKR(e.property) + "\nInitial equity: " + fmtPKR(e.equity) +
    "\nFinancing: " + fmtPKR(e.financing) + "\nEstimated monthly payment: " + fmtPKR(e.monthly) + "\nTenure: " + e.tenure +
    " years\nIllustrative rate: " + e.rate + "%\nIllustrative only; not a bank quotation or approval. Excludes fees, taxes, takaful, insurance and future rate changes.";
  var btn = this;
  (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () {
    btn.textContent = "Copied!"; setTimeout(function () { btn.textContent = "Copy estimate"; }, 1800);
  }).catch(function () { window.prompt("Copy the estimate:", txt); });
});

/* ----- Mode 2: Affordable budget ----- */
var lastBudget = null;
var getInc = link("inc", "incNum", true, calcBudget);
var getObl = link("obl", "oblNum", true, calcBudget);
var getAeq = link("aeq", "aeqNum", true, calcBudget);
var getRatio = link("ratio", "ratioNum", false, calcBudget);
var getBRT = link("brt", "brtNum", false, calcBudget);
var getBTN = link("btn", "btnNum", false, calcBudget);

function calcBudget() {
  var inc = getInc(), obl = getObl(), eq = getAeq(), ratio = getRatio(), R = getBRT(), years = getBTN(), err = "";
  if (!(inc > 0)) err = "Please enter a valid monthly income.";
  else if (!(obl >= 0)) err = "Please enter valid monthly obligations (0 or more).";
  else if (!(eq >= 0)) err = "Please enter valid available equity (0 or more).";
  else if (!(ratio >= 20 && ratio <= 50)) err = "Payment-to-income ratio should be between 20% and 50%.";
  else if (!(R >= 0 && R <= 25)) err = "Please enter a rate between 0% and 25%.";
  else if (!(years >= 1 && years <= 30) || years % 1 !== 0) err = "Please enter a valid tenure in whole years.";
  $("budErr").textContent = err;
  if (err) { $("bBudget").textContent = "—"; lastBudget = null; return; }

  var M = Math.max(0, inc * ratio / 100 - obl);
  var F = financingFromPayment(M, R, years);
  var budget = F + eq;
  if (M === 0) $("budErr").textContent = "Existing obligations exceed the illustrative payment capacity — no financing is estimated.";
  $("bBudget").textContent = fmtPKR(budget);
  $("bFin").textContent = fmtPKR(F);
  $("bEq").textContent = fmtPKR(eq);
  $("bMonthly").textContent = fmtPKR(M);
  $("bEqPct").textContent = budget > 0 ? (eq / budget * 100).toFixed(1) + "%" : "—";
  lastBudget = { budget: budget, financing: F, equity: eq, monthly: M };
}

calcPayment(); calcBudget();
calcStarted = false; // count "started" only on real user interaction

/* ===== FAQ accordion ===== */
document.querySelectorAll(".faq-item button").forEach(function (b) {
  b.addEventListener("click", function () {
    var open = b.getAttribute("aria-expanded") === "true";
    b.setAttribute("aria-expanded", !open);
    b.nextElementSibling.hidden = open;
  });
});

/* ===== Submission (to landtrack.pk) ===== */
function submitData(form, data) {
  if (!SUBMIT_URL) return Promise.reject(new Error("Form endpoint is not configured yet. Please set SUBMIT_URL in script.js."));
  var utm = {};
  new URLSearchParams(location.search).forEach(function (v, k) { if (k.indexOf("utm_") === 0) utm[k] = v; });
  return fetch(SUBMIT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form: form, data: data, utm: utm, page: location.href, submitted_at: new Date().toISOString() })
  }).then(function (res) { if (!res.ok) throw new Error("Submission failed. Please try again."); return res; });
}
var PHONE_RE = /^(\+?\d[\d\s-]{8,16}\d)$/;
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ===== Partnership form ===== */
var partnerStarted = false;
$("partnerForm").addEventListener("input", function () { if (!partnerStarted) { partnerStarted = true; track("institutional_form_started"); } });
$("partnerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = this, err = "";
  if (f.website_hp.value) return; // spam honeypot
  ["pOrg", "pType", "pName", "pDes", "pEmail", "pPhone", "pCity"].forEach(function (id) { if (!$(id).value.trim()) err = "Please fill all required (*) fields."; });
  if (!err && !EMAIL_RE.test($("pEmail").value.trim())) err = "Please enter a valid business email.";
  if (!err && !PHONE_RE.test($("pPhone").value.trim())) err = "Please enter a valid contact number.";
  if (!err && !$("pConsent").checked) err = "Please provide consent to be contacted.";
  $("pErr").textContent = err;
  if (err) return;

  var data = {
    organization: $("pOrg").value.trim(), organization_type: $("pType").value, full_name: $("pName").value.trim(),
    designation: $("pDes").value.trim(), email: $("pEmail").value.trim(), phone: $("pPhone").value.trim(),
    city: $("pCity").value.trim(), website: $("pWeb").value.trim(), requirements: $("pReq").value.trim(),
    interests: Array.prototype.map.call(f.querySelectorAll("[name=interests]:checked"), function (c) { return c.value; }),
    consent_contact: true
  };
  var btn = f.querySelector("[type=submit]"); btn.disabled = true; btn.textContent = "Submitting…";
  submitData("partnership", data).then(function () {
    track("institutional_form_submitted");
    f.reset(); $("pOk").classList.remove("hidden");
  }).catch(function (ex) { $("pErr").textContent = ex.message; })
    .finally(function () { btn.disabled = false; btn.textContent = "Request a Partnership Discussion"; });
});

document.querySelectorAll("[data-partner]").forEach(function (b) {
  b.addEventListener("click", function () {
    $("pType").value = b.dataset.partner;
    $("contact").scrollIntoView();
    setTimeout(function () { $("pOrg").focus(); }, 400);
  });
});

/* ===== Onboarding (multi-step) ===== */
var STEPS = [
  { key: "journey", title: "Where are you in your homeownership journey?", options: [
    ["home_and_financing", "I need a home and financing"], ["existing_approval", "I already have financing approval"],
    ["selected_property", "I have selected a property"], ["eligibility", "I want to understand my eligibility"]] },
  { key: "city", title: "Which city are you looking in?", options: ["Karachi", "Lahore", "Islamabad / Rawalpindi", "Faisalabad", "Multan", "Sialkot", "Gujranwala", "Sahiwal", "Other"] },
  { key: "property_type", title: "What type of property are you looking for?", options: ["Ready apartment", "Ready house", "Under-construction apartment", "Construction on owned land", "Open to options"] },
  { key: "budget", title: "What is your approximate budget?", options: ["Below PKR 5m", "PKR 5–10m", "PKR 10–25m", "PKR 25–50m", "Above PKR 50m", "Undecided"],
    extra: { key: "budget_exact", label: "Exact amount in PKR (optional)" } },
  { key: "employment", title: "What best describes your employment?", options: ["Salaried", "Business owner / self-employed", "Overseas Pakistani", "Other"] },
  { key: "income", title: "Monthly household income", options: ["Below PKR 75k", "PKR 75–150k", "PKR 150–300k", "PKR 300–500k", "Above PKR 500k", "Prefer to discuss privately"] },
  { key: "equity", title: "How much initial equity (down payment) can you arrange?", options: ["Below 10%", "10–20%", "20–30%", "Above 30%", "Unsure"],
    extra: { key: "equity_exact", label: "Exact amount in PKR (optional)" } },
  { key: "preference", title: "Financing preference", options: ["Islamic home financing", "Government-supported housing finance", "Explore all applicable options"] },
  { key: "status", title: "What is your current financing status?", options: ["Not yet approached an institution", "Application submitted", "Preliminary eligibility received", "Sanctioned / conditionally approved"] },
  { key: "contact", title: "How can we reach you?", contact: true },
  { key: "review", title: "Review your details", review: true }
];
var ob = { step: 0, data: {} };

function openOnboarding(journey) {
  ob.step = 0;
  if (journey) { ob.data.journey = journey; track("customer_journey_selected"); }
  if (lastEstimate) ob.data.calculator_estimate = lastEstimate; // passed in memory, not URL
  if (lastBudget) ob.data.budget_estimate = lastBudget;
  $("onboard").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  track("onboarding_started");
  renderStep();
}
function closeOnboarding() { $("onboard").classList.add("hidden"); document.body.style.overflow = ""; }
$("obClose").addEventListener("click", closeOnboarding);
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("onboard").classList.contains("hidden")) closeOnboarding(); });

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function labelFor(step, val) {
  var o = (step.options || []).filter(function (x) { return (Array.isArray(x) ? x[0] : x) === val; })[0];
  return o ? (Array.isArray(o) ? o[1] : o) : val;
}

function renderStep() {
  var s = STEPS[ob.step], d = ob.data, html = "";
  $("obProg").style.width = ((ob.step + 1) / STEPS.length * 100) + "%";
  $("obStepLbl").textContent = "Step " + (ob.step + 1) + " of " + STEPS.length;
  $("obTitle").textContent = s.title;
  $("obErr").textContent = "";
  $("obBack").style.visibility = ob.step === 0 ? "hidden" : "visible";
  $("obNext").textContent = s.review ? "Submit" : "Continue";
  $("obNext").disabled = false;

  if (s.options) {
    html += '<div class="opts" role="radiogroup">';
    s.options.forEach(function (o) {
      var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o;
      html += '<button type="button" role="radio" class="opt' + (d[s.key] === v ? " selected" : "") + '" aria-checked="' + (d[s.key] === v) + '" data-v="' + esc(v) + '">' + esc(l) + "</button>";
    });
    html += "</div>";
  }
  if (s.extra) html += '<div class="field"><label for="obExtra">' + s.extra.label + '</label><input type="text" inputmode="numeric" id="obExtra" value="' + esc(d[s.extra.key]) + '"></div>';
  if (s.key === "status" && d.status === "Sanctioned / conditionally approved") html += approvedFields();
  if (s.contact) html += contactFields();
  if (s.review) html += reviewHtml();
  $("obBody").innerHTML = html;

  $("obBody").querySelectorAll(".opt").forEach(function (b) {
    b.addEventListener("click", function () {
      d[s.key] = b.dataset.v;
      if (s.key === "status") { saveApproved(); renderStep(); return; }
      $("obBody").querySelectorAll(".opt").forEach(function (x) { x.classList.remove("selected"); x.setAttribute("aria-checked", "false"); });
      b.classList.add("selected"); b.setAttribute("aria-checked", "true");
    });
  });
  $("obBody").querySelectorAll("[data-edit]").forEach(function (a) {
    a.addEventListener("click", function () { ob.step = +a.dataset.edit; renderStep(); });
  });
  var first = $("obBody").querySelector("button, input"); if (first) first.focus();
}

function approvedFields() {
  var d = ob.data;
  return '<p class="small muted">Optional — please do not upload approval documents at this stage.</p>' +
    '<div class="field"><label for="apInst">Financial institution</label><input id="apInst" value="' + esc(d.approved_institution) + '"></div>' +
    '<div class="field"><label for="apAmt">Approved amount (PKR)</label><input id="apAmt" inputmode="numeric" value="' + esc(d.approved_amount) + '"></div>' +
    '<div class="field"><label for="apVal">Approval validity</label><input id="apVal" placeholder="e.g. valid until March 2027" value="' + esc(d.approval_validity) + '"></div>' +
    '<div class="field"><label for="apLoc">Preferred location</label><input id="apLoc" value="' + esc(d.preferred_location) + '"></div>';
}
function saveApproved() {
  if (!$("apInst")) return;
  ob.data.approved_institution = $("apInst").value.trim();
  ob.data.approved_amount = $("apAmt").value.trim();
  ob.data.approval_validity = $("apVal").value.trim();
  ob.data.preferred_location = $("apLoc").value.trim();
}
function contactFields() {
  var d = ob.data, m = d.contact_method || "Phone call";
  return '<div class="field"><label for="cName">Full name *</label><input id="cName" autocomplete="name" value="' + esc(d.full_name) + '"></div>' +
    '<div class="field"><label for="cMobile">Mobile number *</label><input id="cMobile" type="tel" autocomplete="tel" placeholder="03XX XXXXXXX or +CC..." value="' + esc(d.mobile) + '"></div>' +
    '<div class="field"><label for="cWa">WhatsApp (if different)</label><input id="cWa" type="tel" value="' + esc(d.whatsapp) + '"></div>' +
    '<div class="field"><label for="cEmail">Email *</label><input id="cEmail" type="email" autocomplete="email" value="' + esc(d.email) + '"></div>' +
    '<div class="field"><label for="cMethod">Preferred contact method</label><select id="cMethod">' +
    ["Phone call", "WhatsApp", "Email"].map(function (x) { return "<option" + (x === m ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select></div>";
}
function reviewHtml() {
  var d = ob.data, rows = "";
  STEPS.forEach(function (s, i) {
    if (s.review) return;
    var val = s.contact ? [d.full_name, d.mobile, d.email].filter(Boolean).join(" · ") : labelFor(s, d[s.key]);
    if (s.extra && d[s.extra.key]) val += " (" + d[s.extra.key] + ")";
    rows += '<div><dt>' + esc(s.title) + '</dt><dd>' + esc(val || "—") + ' <button type="button" class="btn-link" data-edit="' + i + '">Edit</button></dd></div>';
  });
  return '<dl class="summary">' + rows + "</dl>" +
    '<label class="consent"><input type="checkbox" id="obConsent"' + (d.consent_contact ? " checked" : "") + '> I agree to be contacted by LandTrack.pk regarding my homeownership inquiry and acknowledge the <a href="https://landtrack.pk/privacy-policy" target="_blank">Privacy Policy</a>. *</label>' +
    '<label class="consent"><input type="checkbox" id="obMarketing"' + (d.consent_marketing ? " checked" : "") + '> I would like to receive updates and offers from LandTrack.pk (optional).</label>' +
    '<p class="small muted">Your details will not be shared with any financial institution without your specific consent.</p>';
}

function validateStep() {
  var s = STEPS[ob.step], d = ob.data;
  if (s.options && !d[s.key]) return "Please select an option to continue.";
  if (s.extra) d[s.extra.key] = $("obExtra").value.trim();
  if (s.key === "status") saveApproved();
  if (s.contact) {
    d.full_name = $("cName").value.trim(); d.mobile = $("cMobile").value.trim();
    d.whatsapp = $("cWa").value.trim(); d.email = $("cEmail").value.trim(); d.contact_method = $("cMethod").value;
    if (!d.full_name) return "Please enter your full name.";
    if (!PHONE_RE.test(d.mobile)) return "Please enter a valid mobile number.";
    if (d.whatsapp && !PHONE_RE.test(d.whatsapp)) return "Please enter a valid WhatsApp number.";
    if (!EMAIL_RE.test(d.email)) return "Please enter a valid email address.";
  }
  if (s.review) {
    d.consent_contact = $("obConsent").checked; d.consent_marketing = $("obMarketing").checked;
    if (!d.consent_contact) return "Please provide consent to be contacted.";
  }
  return "";
}

$("obNext").addEventListener("click", function () {
  var err = validateStep();
  if (err) { $("obErr").textContent = err; return; }
  track("onboarding_step_completed");
  if (ob.step < STEPS.length - 1) { ob.step++; renderStep(); return; }

  var btn = this; btn.disabled = true; btn.textContent = "Submitting…";
  ob.data.consent_timestamp = new Date().toISOString();
  submitData("homebuyer", ob.data).then(function () {
    track("onboarding_submitted");
    $("obTitle").textContent = "Your Homeownership Journey Has Started";
    $("obBody").innerHTML = "<p>Thank you for sharing your requirements. Our team will review your inquiry and connect with you to discuss suitable next steps.</p>";
    $("obProg").style.width = "100%";
    $("obBack").style.visibility = "hidden";
    btn.textContent = "Close"; btn.disabled = false;
    btn.onclick = function () { btn.onclick = null; ob = { step: 0, data: {} }; closeOnboarding(); };
  }).catch(function (ex) {
    $("obErr").textContent = ex.message; // inputs preserved, user can retry
    btn.disabled = false; btn.textContent = "Submit";
  });
});
$("obBack").addEventListener("click", function () {
  var s = STEPS[ob.step];
  if (s.extra && $("obExtra")) ob.data[s.extra.key] = $("obExtra").value.trim();
  if (s.key === "status") saveApproved();
  if (ob.step > 0) { ob.step--; renderStep(); }
});

document.querySelectorAll("[data-journey]").forEach(function (b) {
  b.addEventListener("click", function () {
    if (b.closest(".hero")) track("hero_get_started_click");
    openOnboarding(b.dataset.journey);
  });
});
["calcDiscuss", "budDiscuss"].forEach(function (id) {
  $(id).addEventListener("click", function () {
    track("calculator_cta_clicked");
    if (id === "calcDiscuss" && lastEstimate) ob.data.preference = { islamic: "Islamic home financing", government: "Government-supported housing finance", explore: "Explore all applicable options" }[lastEstimate.preference];
    openOnboarding("home_and_financing");
  });
});

track("home_finance_page_view");
