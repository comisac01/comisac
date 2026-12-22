(function () {
  const endpoint = "https://adroid-admin.vercel.app/api/v1/conferences/c2/dates";
  const format = (value) => new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  fetch(endpoint).then((response) => response.ok ? response.json() : { dates: [] }).then((payload) => {
    const dates = Array.isArray(payload.dates) ? payload.dates : [];
    const early = dates.find(({ name }) => name.toLowerCase() === "early registration");
    const visible = dates.filter(({ name }) => name.toLowerCase() !== "early registration");
    const text = (item) => item.date.map(format).join(" - ");
    const home = document.querySelector("#important-dates-home");
    if (home) home.innerHTML = visible.map((item) => `<p class="dates text-center">${item.name} - ${text(item)}</p>`).join("");
    const table = document.querySelector("#important-dates-table");
    if (table) { Array.from(table.querySelectorAll("tr")).slice(1).forEach((row) => row.remove()); table.insertAdjacentHTML("beforeend", visible.map((item, index) => `<tr class="${index % 2 ? "table-info" : ""}"><td>${item.name}</td><td>${text(item)}</td></tr>`).join("")); }
    if (early) document.querySelectorAll("th").forEach((header) => { if (/Early Registration/i.test(header.textContent)) header.textContent = `Early Registration (Before ${text(early)})`; if (/Late Registration/i.test(header.textContent)) header.textContent = `Late Registration (After ${text(early)})`; });
  }).catch(() => {});
})();
