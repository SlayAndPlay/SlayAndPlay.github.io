// Portfolio: replay the old and new lookups at their real speeds.
const race = document.querySelector("[data-race]");

if (race && Element.prototype.animate) {
  const controls = race.querySelector(".race");
  const button = controls.querySelector("button");
  const status = controls.querySelector("[role=status]");
  const bars = [...race.querySelectorAll(".bar")];

  const run = (bar) =>
    bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: Number(bar.dataset.seconds) * 1000,
    }).finished;

  controls.hidden = false;
  button.addEventListener("click", async () => {
    const [before, after] = bars.map((bar) => Number(bar.dataset.seconds));
    button.disabled = true;
    status.textContent = "Looking up…";
    const oldLookup = run(bars[0]);
    await run(bars[1]);
    status.textContent = "The new one is done. Still waiting on the old one…";
    await oldLookup;
    status.textContent = `The new lookup finished ${(before - after).toFixed(1)} seconds sooner.`;
    button.disabled = false;
  });
}

// Resume: print button.
const printButton = document.getElementById("print");

if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
