const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

const openBtn = document.getElementById("openSidebar");
const closeBtn = document.getElementById("closeSidebar");

openBtn.addEventListener("click", function () {
  sidebar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
});

closeBtn.addEventListener("click", function () {
  sidebar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
});

overlay.addEventListener("click", function () {
  sidebar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
});

