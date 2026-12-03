const filter = document.querySelector(".archive-filter");
const search = document.querySelector("#paper-search");
const status = document.querySelector(".archive-status");
const years = Array.from(document.querySelectorAll(".archive-year"), (section) => {
  const year = section.querySelector("h2").textContent;
  const papers = Array.from(section.querySelectorAll(".archive-paper"), (element) => ({
    element,
    searchableText: `${year} ${element.querySelector("h3").textContent} ${element.querySelector(".paper-meta").textContent}`.toLowerCase(),
  }));
  return { section, papers };
});

function updateResults() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  let total = 0;

  for (const { section, papers } of years) {
    const matches = papers.filter(({ searchableText }) => terms.every((term) => searchableText.includes(term)));
    for (const paper of papers) paper.element.hidden = !matches.includes(paper);
    section.hidden = matches.length === 0;
    total += matches.length;
  }

  status.textContent = total === 1 ? "1 work" : `${total} works`;
}

filter.hidden = false;
search.addEventListener("input", updateResults);
updateResults();
