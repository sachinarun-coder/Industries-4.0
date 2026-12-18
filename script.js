const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    });
  });
}

const technologyTabs = [...document.querySelectorAll(".tech-tab")];
const technologyPanels = [...document.querySelectorAll(".tech-panel")];

function activateTechnologyTab(tab) {
  technologyTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });

  technologyPanels.forEach((panel) => {
    const active = panel.id === `panel-${tab.dataset.panel}`;
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });
}

technologyTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTechnologyTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = technologyTabs[(index + direction + technologyTabs.length) % technologyTabs.length];
    activateTechnologyTab(nextTab);
    nextTab.focus();
  });
});
