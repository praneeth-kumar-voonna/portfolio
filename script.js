const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
const yearEl = document.getElementById("year");

if (yearEl) {
	yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && navList) {
	menuToggle.addEventListener("click", () => {
		const isOpen = navList.classList.toggle("is-open");
		menuToggle.setAttribute("aria-expanded", String(isOpen));
	});

	navList.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			navList.classList.remove("is-open");
			menuToggle.setAttribute("aria-expanded", "false");
		});
	});
}
