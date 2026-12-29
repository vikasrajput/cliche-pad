const sections = Array.from(document.querySelectorAll(".notebook h2:not(#contents)"));
const sidebar = document.querySelector(".section-sidebar");
const sectionList = sidebar.querySelector("ol");

sections.forEach((section) => {
  let node = section.nextSibling;
  let grid;
  let topic;

  while (node && node.nodeName !== "H2") {
    const next = node.nextSibling;

    if (node.nodeName === "H3") {
      if (!grid) {
        grid = document.createElement("div");
        grid.className = "topic-grid";
        node.before(grid);
      }
      topic = document.createElement("div");
      topic.className = "topic";
      grid.append(topic);
    }

    if (topic) topic.append(node);
    node = next;
  }
});

const links = sections.map((section) => {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = `#${section.id}`;
  link.textContent = section.textContent.replace(/^\d+\.\s*/, "");
  item.append(link);
  sectionList.append(item);
  return link;
});

if (sections.length > 0) {
  sidebar.hidden = false;

  const updateCurrentSection = () => {
    let current = -1;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= 1) current = index;
    });
    links.forEach((link, index) => {
      if (index === current) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", updateCurrentSection, { passive: true });
  window.addEventListener("resize", updateCurrentSection);
  updateCurrentSection();
}
