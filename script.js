const drawer = document.getElementById("saved-drawer");

const backdrop = document.getElementById("saved-drawer-backdrop");

const openButton = document.getElementById("open-saved-btn");

const closeButton = document.getElementById("close-saved-drawer");

function openDrawer() {
  drawer.classList.remove("translate-x-full");

  backdrop.classList.remove("hidden");
}

function closeDrawer() {
  drawer.classList.add("translate-x-full");

  backdrop.classList.add("hidden");
}

openButton.addEventListener("click", openDrawer);

closeButton.addEventListener("click", closeDrawer);

 backdrop.addEventListener("click" closeDrawer);
