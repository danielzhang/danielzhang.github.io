const navigation = document.querySelector(".site-nav");

if (navigation) {
  navigation.id = "primary-navigation";

  const menu = document.createElement("button");
  menu.className = "menu-toggle";
  menu.type = "button";
  menu.textContent = "菜单";
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-controls", navigation.id);
  navigation.before(menu);

  function setMenuOpen(open) {
    menu.setAttribute("aria-expanded", String(open));
  }

  menu.addEventListener("click", () => {
    setMenuOpen(menu.getAttribute("aria-expanded") === "false");
  });

  navigation.parentElement.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true" && menu.offsetWidth > 0) {
      setMenuOpen(false);
      menu.focus();
    }
  });
}

if (document.querySelector(".home-main")) {
  const formerResumeLinks = new Map([
    ["#intro-title", "./about/"],
    ["#domains-label", "./about/#expertise"],
    ["#expertise", "./about/#expertise"],
    ["#skills-title", "./about/#expertise"],
    ["#experience", "./about/#experience"],
    ["#experience-title", "./about/#experience"],
    ["#education", "./about/#education"],
    ["#education-title", "./about/#education"],
    ["#contact", "./about/#contact"],
    ["#contact-title", "./about/#contact"],
    ["#print", "./about/#resume"],
    ["#projects", "./about/#projects"],
    ["#projects-title", "./about/#projects"],
    ["#commerce", "./about/#commerce"],
    ["#ai-native", "./about/#ai-native"],
    ["#payments", "./about/#payments"],
    ["#lbs", "./about/#lbs"]
  ]);

  function followFormerResumeLink() {
    const destination = formerResumeLinks.get(window.location.hash);
    if (destination) {
      window.location.replace(new URL(destination, document.baseURI));
    }
  }

  followFormerResumeLink();
  window.addEventListener("hashchange", followFormerResumeLink);
}
