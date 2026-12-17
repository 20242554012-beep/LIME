const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const income = document.getElementById("income");
const history = document.getElementById("history");
const debt = document.getElementById("debt");
const incomeValue = document.getElementById("incomeValue");
const historyValue = document.getElementById("historyValue");
const debtValue = document.getElementById("debtValue");
const score = document.getElementById("score");
const scoreRing = document.getElementById("scoreRing");
const decision = document.getElementById("demoDecision");
const contributionBars = document.getElementById("contributionBars");

const historyLabels = ["Limited", "Good", "Excellent"];
const debtLabels = ["Low", "Medium", "High"];

function updateDemo() {
  const incomeAmount = Number(income.value);
  const historyLevel = Number(history.value);
  const debtLevel = Number(debt.value);

  incomeValue.textContent = `₹${incomeAmount.toLocaleString("en-IN")}`;
  historyValue.textContent = historyLabels[historyLevel];
  debtValue.textContent = debtLabels[debtLevel];

  // Teaching-only scoring formula, not a trained model.
  const incomeContribution = (incomeAmount - 60000) / 25000;
  const historyContribution = (historyLevel - 1) * 0.55;
  const debtContribution = (1 - debtLevel) * 0.42;
  const rawScore = 0.5 + incomeContribution * 0.18 +
    historyContribution * 0.22 + debtContribution * 0.18;
  const probability = Math.max(0.08, Math.min(0.92, rawScore));
  const percent = Math.round(probability * 100);

  score.textContent = `${percent}%`;
  decision.textContent = percent >= 60 ? "More favourable" :
    percent <= 40 ? "Less favourable" : "Borderline";
  scoreRing.style.borderTopColor = percent >= 50 ? "#2f6fed" : "#c65a62";
  scoreRing.style.borderRightColor = percent >= 50 ? "#2f6fed" : "#c65a62";

  const features = [
    { name: "Monthly income", value: incomeContribution * 0.18 },
    { name: "Credit history", value: historyContribution * 0.22 },
    { name: "Existing debt", value: debtContribution * 0.18 }
  ];
  const maxMagnitude = Math.max(0.1, ...features.map(f => Math.abs(f.value)));
  contributionBars.innerHTML = features.map(feature => {
    const magnitude = Math.abs(feature.value);
    const width = Math.max(3, magnitude / maxMagnitude * 100);
    const positive = feature.value >= 0;
    return `<div class="contribution-row">
      <span>${feature.name}</span>
      <div class="contribution-track"><div class="contribution-fill ${positive ? "pos" : "neg"}" style="width:${width}%"></div></div>
      <strong style="color:${positive ? "#16866a" : "#c65a62"}">${feature.value >= 0 ? "+" : ""}${feature.value.toFixed(2)}</strong>
    </div>`;
  }).join("");
}

[income, history, debt].forEach(control => control.addEventListener("input", updateDemo));
updateDemo();

const copyButton = document.getElementById("copyCode");
copyButton.addEventListener("click", async () => {
  const code = document.getElementById("pythonCode").innerText;
  try {
    await navigator.clipboard.writeText(code);
    copyButton.textContent = "Copied!";
    setTimeout(() => copyButton.textContent = "Copy code", 1600);
  } catch (error) {
    copyButton.textContent = "Select code to copy";
  }
});
