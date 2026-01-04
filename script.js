const stepCards = document.querySelectorAll(".step-card");
const toggleMoreButton = document.getElementById("toggle-more");

stepCards.forEach((card) => {
  const header = card.querySelector(".step-header");
  const content = card.querySelector(".step-content");

  header.addEventListener("click", () => {
    const isOpen = content.classList.toggle("is-open");
    header.setAttribute("aria-expanded", isOpen.toString());
  });
});

const hiddenCards = Array.from(document.querySelectorAll(".step-card.is-hidden"));

if (hiddenCards.length === 0 && toggleMoreButton) {
  toggleMoreButton.style.display = "none";
}

if (toggleMoreButton) {
  toggleMoreButton.addEventListener("click", () => {
    const isExpanded = toggleMoreButton.dataset.expanded === "true";

    hiddenCards.forEach((card) => {
      card.style.display = isExpanded ? "none" : "flex";
    });

    toggleMoreButton.dataset.expanded = (!isExpanded).toString();
    toggleMoreButton.textContent = isExpanded ? "查看更多步骤" : "收起步骤";
  });
}
