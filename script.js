const leads = document.querySelector("#leads");
const conversion = document.querySelector("#conversion");
const orderValue = document.querySelector("#orderValue");
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function updateLossCalculator() {
  const leadCount = Number(leads.value);
  const customerValue = Math.max(Number(orderValue.value) || 0, 0);
  const improvement = Number(conversion.value);
  const monthly = leadCount * customerValue * (improvement / 100);

  document.querySelector("#leads-value").textContent = leadCount;
  document.querySelector("#conversion-value").textContent = improvement;
  document.querySelector("#monthly-loss").textContent = currency.format(monthly);
  document.querySelector("#yearly-loss").textContent = currency.format(monthly * 12);
}

leads.addEventListener("input", updateLossCalculator);
conversion.addEventListener("input", updateLossCalculator);
orderValue.addEventListener("input", updateLossCalculator);
updateLossCalculator();

const estimateRanges = {
  web: [3000, 6000, "3–5 weeks"],
  webapp: [8000, 18000, "8–14 weeks"],
  mobile: [12000, 25000, "10–16 weeks"],
  automation: [2500, 8000, "2–6 weeks"]
};

function updateEstimate() {
  const project = document.querySelector('input[name="project"]:checked').value;
  const complexity = Number(document.querySelector('input[name="complexity"]:checked').value);
  const [baseLow, baseHigh, time] = estimateRanges[project];
  const low = Math.round((baseLow * complexity) / 500) * 500;
  const high = Math.round((baseHigh * complexity) / 500) * 500;
  document.querySelector("#estimate-range").textContent = `${currency.format(low).replace(".00", "")} – ${currency.format(high).replace(".00", "")}`;
  document.querySelector("#estimate-time").textContent = time;
}

document.querySelectorAll("#project-options input, #complexity-options input").forEach(input => {
  input.addEventListener("change", updateEstimate);
});
updateEstimate();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelector("#inquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#form-status");
  const name = new FormData(form).get("name");
  status.textContent = `Thanks, ${name}. Your inquiry is ready to send—connect this form to email or your CRM to receive submissions.`;
  form.reset();
});
