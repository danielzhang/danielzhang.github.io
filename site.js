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

const aboutResumeUrl = document.querySelector("[data-resume-url]")?.dataset.resumeUrl;
if (aboutResumeUrl || document.querySelector(".home-main")) {
  const resumeUrl = new URL(aboutResumeUrl || "./resume/", document.baseURI);
  const resumeSections = new Set([
    "resume", "expertise", "experience", "projects", "education", "contact",
    "commerce", "ai-native", "payments", "lbs"
  ]);
  const oldSkillLinks = new Set(["domains-label", "skills-title"]);

  function followFormerResumeLink() {
    const id = window.location.hash.slice(1);
    if (!aboutResumeUrl && id === "intro-title") {
      window.location.replace(new URL("./about/", document.baseURI));
      return;
    }
    const section = id.replace(/-title$/, "");
    const target = oldSkillLinks.has(id) ? "expertise" : id === "print" ? "resume" : section;
    if (resumeSections.has(target) && !document.getElementById(id)) {
      const destination = new URL(resumeUrl);
      destination.hash = target;
      window.location.replace(destination);
    }
  }

  followFormerResumeLink();
  window.addEventListener("hashchange", followFormerResumeLink);
}
