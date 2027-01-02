const PROMO_CODE = "SOLIS25";
const PROMO_DISCOUNT = 25;

const destinations = [
  {
    id: "santorini",
    name: "Santorini, Greece",
    category: "Beach & Islands",
    price: 1499,
    rating: 4.9,
    reviews: 218,
    days: 7,
    region: "Europe",
    img: "img/greece.jpeg",
    tagline: "Whitewashed Oia Suites & Caldera Sunset Sailing",
  },
  {
    id: "kyoto",
    name: "Kyoto, Japan",
    category: "Culture & History",
    price: 1890,
    rating: 4.9,
    reviews: 142,
    days: 8,
    region: "Asia",
    img: "img/kyoto.jpeg",
    tagline: "Ancient Temples, Bamboo Groves & Kaiseki Ryokans",
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu, Peru",
    category: "Mountain & Adventure",
    price: 1499,
    rating: 4.9,
    reviews: 178,
    days: 7,
    region: "South America",
    img: "img/peru.jpeg",
    tagline: "Sacred Valley Sanctuaries & Sunrise Over the Andes",
  },
  {
    id: "zanzibar",
    name: "Zanzibar, Tanzania",
    category: "Beach & Islands",
    price: 1650,
    rating: 4.9,
    reviews: 134,
    days: 8,
    region: "Africa",
    img: "img/Tanzanian.avif",
    tagline: "Powder-White Sands, Spice Plantations & Coral Atolls",
  },
  {
    id: "amalfi",
    name: "Amalfi Coast, Italy",
    category: "Luxury",
    price: 2390,
    rating: 5.0,
    reviews: 96,
    days: 7,
    region: "Europe",
    img: "img/italy.jpeg",
    tagline: "Positano Cliffside Villas & Private Capri Yachting",
  },
  {
    id: "bali",
    name: "Bali, Indonesia",
    category: "Luxury",
    price: 1499,
    rating: 4.9,
    reviews: 218,
    days: 9,
    region: "Asia",
    img: "img/indonesia.jpeg",
    tagline: "Ubud Jungle Infinity Pools & Uluwatu Ocean Cliffs",
  },
  {
    id: "venice",
    name: "Venice, Italy",
    category: "Culture & History",
    price: 1750,
    rating: 4.8,
    reviews: 164,
    days: 6,
    region: "Europe",
    img: "img/venice.jpeg",
    tagline: "Grand Canal Palazzos, Gondola Rides & Quiet Lagoon Islands",
  },

  {
    id: "tokyo",
    name: "Tokyo, Japan",
    category: "Culture & History",
    price: 2050,
    rating: 4.8,
    reviews: 187,
    days: 8,
    region: "Asia",
    img: "img/tokyo.jpeg",
    tagline: "Lantern-Lit Side Streets, Sushi Counters & Hidden Shrines",
  },

  {
    id: "maldives",
    name: "Maldives",
    category: "Luxury",
    price: 2850,
    rating: 5.0,
    reviews: 88,
    days: 7,
    img: "img/sea.jpg",
    tagline: "Overwater Villas, Private Reef Dives & Sunset Dhoni Cruises",
  },
];

const deals = [
  {
    id: "santorini",
    label: "SAVE $350 • EARLY SPRING",
    labelColor: " bg-[#F86A4B]",
    was: 1849,
    perk: "includes private sunset catamaran cruise",
  },

  {
    id: "zanzibar",
    label: "FREE SPA & TRANSFERS",
    labelColor: "bg-[#1E6072]",
    was: 1950,
    perk: "Beachfront villa & Stone Town tour",
  },

  {
    id: "kyoto",
    label: "SAVE $400 • AUTUMN LEAVES",
    labelColor: "bg-[#F86A4B]",
    was: 2290,
    perk: "Private tea ceremony & ryokan kaiseki dinner",
  },

  {
    id: "bali",
    label: "SAVE $300 • WINTER SUN",
    labelColor: "bg-[#1E6072]",
    was: 1799,
    perk: "Suite upgrade & private airport transfers",
  },
];

const gallaries = {
  santorini: [
    {
      src: "img/domes.jpeg",
      alt: "Blue Church domes above the sea in Santorini",
    },
    {
      src: "img/santorini-steps.jpeg",
      alt: "Stones steps leading down to the sea in Santorini",
    },
  ],
  kyoto: [
    {
      src: "img/autumn.jpeg",
      alt: "A pagoda above the city at sunset, with autumn trees in front ",
    },
  ],
  "machu-picchu": [
    {
      src: "img/peru_2.jpeg",
      alt: "Green terraces and stone ruins at Machu Picchu",
    },
  ],

  bali: [
    {
      src: "img/bali-temple.jpeg",
      alt: " A sea temple on a rock at sunset in Bali ",
    },
    {
      src: "img/bali-terraces.jpeg",
      alt: "Rice terraces among palm trees in Bali",
    },
  ],

  zanzibar: [
    {
      src: "img/beach.jpeg",
      alt: "Waves rolling onto a white sandy beach at sunset",
    },
  ],
  maldives: [
    {
      src: "img/diving.jpeg",
      alt: "A scuba diver besides a shoal o yellow fish",
    },
  ],
};

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  } catch {
    return [];
  }
}

function setWishlist(list) {
  try {
    localStorage.setItem("wishlist", JSON.stringify(list));
  } catch {}
}

function updateWishlistCount() {
  const badge = document.getElementById("wishlist-count");
  if (!badge) return;
  const count = getWishlist().length;
  badge.textContent = count;
  badge.classList.toggle("scale-0", count === 0);
}

function heartHTML(id, name, saved) {
  return `
      <button
       type="button"
      data-save-destination
      data-id="${id}"
      aria-label="Save ${name}"
      aria-pressed="${saved}"
      class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F5F8FA] text-xl transition-transform   active:scale-90 ${saved ? "text-[#F86A4B]" : "text-[#155060]"}">
    <i class="${saved ? "fas" : "far"} fa-heart pointer-events-none"></i>
      </button>`;
}

function cardHTML(d) {
  const saved = getWishlist().includes(d.id);
  return `
    <div class="group overflow-hidden rounded-3xl  shadow-sm hover:shadow-2xl transition-all duration-300">
      <div data-view-details data-id="${d.id}" class="relative cursor-pointer overflow-hidden rounded-t-3xl">
        <img
          data-view-details
          data-id="${d.id}"
          src="${d.img}"
          alt="${d.name}"
          class="rounded-t-3xl object-cover h-[250px] w-full transition-transform group-hover:scale-105 duration-700 ease-in-out"
        /> 
        <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-[#09323d] via-transparent to-[#0000008e]"> </div>

        <div class="absolute flex right-4 left-4 top-3 items-center text-[#155060] justify-between">
          <span class="bg-[#F5F8FA] rounded-full text-sm font-semibold py-[2px] px-[10px]">
            ${d.category}
          </span>
         ${heartHTML(d.id, d.name, saved)}
        </div>

        <div class="flex absolute items-center right-4 left-4 bottom-9 justify-between">
          <h3 class="font-serif text-white font-medium text-xl">${d.name}</h3>
          <p class="text-sm uppercase text-[#ffffffaf]">from</p>
        </div>

        <div class="flex absolute items-center font-sans right-4 left-4 bottom-2 justify-between">
          <div class="flex items-center gap-1">
            <div class="flex text-xs text-[#FBBF3D] gap-[2px]">
              <i class="fa fa-star"></i>
              <i class="fa fa-star"></i>
              <i class="fa fa-star"></i>
              <i class="fa fa-star"></i>
              <i class="fa fa-star"></i>
            </div>
            <div class="text-sm font-bold text-[white]">
              <span>${d.rating.toFixed(1)}</span>
            </div>
            <div class="text-sm text-[#ffffffc0]">
              <p>(${d.reviews})</p>
            </div>
          </div>

          <div class="font-semibold text-[white] text-2xl">
            <span>$${d.price.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div class="space-y-[10px] text-[#155060] p-[10px]">
        <div class="flex pl-[10px] text-sm gap-[8px] items-center">
          <i class="far fa-clock"></i>
          <p class="font-medium text-sm">${d.days} Days / ${d.days - 1} Nights . ${d.region}</p>
        </div>
        <p class="pb-[10px] md:pb-[20px] border-b text-center border-[#00000028] text-xs md:text-base">
          ${d.tagline}
        </p>
      </div>

      <div class="flex flex-wrap gap-3 items-center justify-center p-[10px]">
        <p class="text-[#155060] text-sm">Per person, double occupancy</p>
        <button
          data-view-details
          data-id="${d.id}"
          class="bg-[#153C46] hover:bg-[#F86A4B] cursor-pointer text-white md:font-semibold rounded-xl p-[6px] md:px-[15px] md:py-[7px]"
        >
          View Details
        </button>
      </div>
    </div>`;
}

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");
const openBtn = document.getElementById("openSidebar");
const closeBtn = document.getElementById("closeSidebar");

function showSidebar() {
  sidebar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
}

function hideSidebar() {
  sidebar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
}

if (sidebar && overlay && openBtn && closeBtn) {
  openBtn.addEventListener("click", showSidebar);
  closeBtn.addEventListener("click", hideSidebar);
  overlay.addEventListener("click", hideSidebar);
}

const grid = document.getElementById("destination-grid");
const noResults = document.getElementById("no-destinations");

function renderDestinations(list) {
  if (!grid) return;
  grid.innerHTML = list.map(cardHTML).join("");
  if (noResults) {
    noResults.style.display = list.length === 0 ? "block" : "none";
  }
}

renderDestinations(destinations);

if (grid) {
  let activeCategory = "All";

  const budgetRange = document.getElementById("budget-range");
  const budgetValue = document.getElementById("budget-value");
  const searchInput = document.getElementById("destination-search");
  const SortSelect = document.getElementById("sort-select");

  function applyFilters() {
    const maxBudget = Number(budgetRange.value);
    const query = searchInput.value.trim().toLowerCase();

    const list = destinations.filter(function (d) {
      return (
        (activeCategory === "All" || d.category === activeCategory) &&
        d.price <= maxBudget &&
        d.name.toLowerCase().includes(query)
      );
    });

    if (SortSelect.value === "price-low")
      list.sort((a, b) => a.price - b.price);
    if (SortSelect.value === "price-high")
      list.sort((a, b) => b.price - a.price);
    if (SortSelect.value === "rating") list.sort((a, b) => b.rating - a.rating);

    renderDestinations(list);
  }

  budgetRange.addEventListener("input", function () {
    budgetValue.textContent = "$" + budgetRange.value;
    applyFilters();
  });

  const pillButtons = document.querySelectorAll("[data-filter]");

  function setActivePill() {
    pillButtons.forEach(function (btn) {
      const active = btn.dataset.filter.trim() === activeCategory;
      btn.classList.toggle("bg-[#155060]", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("bg-[#FAF6F0]", !active);
      btn.classList.toggle("text-[#000000e0]", !active);
    });
  }

  pillButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.dataset.filter.trim();
      setActivePill();
      applyFilters();
    });
  });

  setActivePill();

  searchInput.addEventListener("input", applyFilters);
  SortSelect.addEventListener("change", applyFilters);
}

const menuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");
const headerBook = document.getElementById("header-book");
if (menuBtn && navLinks && headerBook) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("hidden");
    navLinks.classList.toggle("flex");
    headerBook.classList.toggle("hidden");
  });
}

const navbar = document.getElementById("navbar");
if (navbar) {
  function updateNavbar() {
    const scrolled = window.scrollY > 40;
    navbar.classList.toggle("bg-[#00000042]", !scrolled);
    navbar.classList.toggle("bg-[#163D47]/95", scrolled);
    navbar.classList.toggle("backdrop-blur-md", scrolled);
    navbar.classList.toggle("shadow-lg", scrolled);
  }
  window.addEventListener("scroll", updateNavbar, { passive: true });
  updateNavbar();
}

const searchBtn = document.getElementById("search-btn");
const destinationsSection = document.getElementById("destinations");
if (searchBtn && destinationsSection) {
  searchBtn.addEventListener("click", function () {
    destinationsSection.scrollIntoView({ behavior: "smooth" });
  });
}

document.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-save-destination]");
  if (!btn) return;

  const id = btn.dataset.id;
  const d = destinations.find(function (x) {
    return x.id === id;
  });
  const list = getWishlist();
  const wasSaved = list.includes(id);

  setWishlist(
    wasSaved
      ? list.filter(function (x) {
          return x !== id;
        })
      : [...list, id],
  );
  btn.outerHTML = heartHTML(id, d ? d.name : "destinations", !wasSaved);
  updateWishlistCount();
  renderSidebar();
  renderWishlist();
});

updateWishlistCount();

const savedTab = document.getElementById("tab-saved");
const confirmedTab = document.getElementById("tab-confirmed");
const savedPanel = document.getElementById("sidebar-saved");
const confirmedPanel = document.getElementById("sidebar-confirmed");

function savedItemHTML(d) {
  return `
    <div class="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
      <img src="${d.img}" alt="${d.name}" class="h-16 w-16 flex-none rounded-xl object-cover" />
      <div class="min-w-0 flex-1">
        <h3 class="truncate font-serif text-lg font-semibold text-[#155060]">${d.name}</h3>
        <p class="text-xs text-slate-500">${d.days} Days . ${d.region}</p>
        <p class="text-sm font-semibold text-[#155060]">$${d.price.toLocaleString()}</p>
      </div>
      <button
        type="button"
        data-remove-saved
        data-id="${d.id}"
        aria-label="Remove ${d.name}"
        class="flex h-9 w-9 flex-none cursor-pointer items-center justify-center rounded-full bg-[#FAF6F0] text-[#155060] transition-colors hover:bg-[#F86A4B] hover:text-white"
      >
        <i class="fa fa-times pointer-events-none"></i>
      </button>
    </div>`;
}
function setSidebarTab(tab) {
  const showSaved = tab === "saved";
  savedPanel.classList.toggle("hidden", !showSaved);
  confirmedPanel.classList.toggle("hidden", showSaved);

  savedTab.classList.toggle("text-[#155060]", showSaved);
  savedTab.classList.toggle("border-[#F86A4B]", showSaved);
  savedTab.classList.toggle("border-transparent", !showSaved);

  confirmedTab.classList.toggle("text-[#155060]", !showSaved);
  confirmedTab.classList.toggle("border-[#F86A4B]", !showSaved);
  confirmedTab.classList.toggle("border-transparent", showSaved);
}

function renderSidebar() {
  if (!savedPanel) return;

  const savedIds = getWishlist();
  const saved = destinations.filter(function (d) {
    return savedIds.includes(d.id);
  });

  savedTab.textContent = "Saved Trips (" + saved.length + ")";
  savedPanel.innerHTML = saved.length
    ? saved.map(savedItemHTML).join("")
    : `<div class="rounded-2xl bg-white p-8 text-center shadow-sm">
     <p class="font-serif text-xl font-semibold text-[#155060]">Nothing Saved yet</p>
     <p class="text-sm text-[#475569]">Tap the heart on any destination to keep it here.</p>
     </div>`;

  const trips = getTrips();
  confirmedTab.textContent = "Confirmed (" + trips.length + ")";
  confirmedPanel.innerHTML = trips.length
    ? trips.map(tripsSidebarHTML).join("")
    : ` <div class="rounded-2xl bg-white p-8 text-center shadow-sm">
       <p class="font-serif text-xl font-semibold text-[#155060]">No confirmed trips</p>
       <p class="text-sm text-[#475569]">Booked trips will show up here. </p>
      </div>`;
}

if (savedTab && confirmedTab && savedPanel && confirmedPanel) {
  savedTab.addEventListener("click", function () {
    setSidebarTab("saved");
  });
  confirmedTab.addEventListener("click", function () {
    setSidebarTab("confirmed");
  });
  setSidebarTab("saved");
  renderSidebar();
}

document.addEventListener("click", function (e) {
  const removeBtn = e.target.closest("[data-remove-saved]");
  if (!removeBtn) return;

  const id = removeBtn.dataset.id;
  const d = destinations.find(function (x) {
    return x.id === id;
  });

  setWishlist(
    getWishlist().filter(function (x) {
      return x !== id;
    }),
  );

  document
    .querySelectorAll('[data-save-destination][data-id="' + id + '"]')
    .forEach(function (b) {
      b.outerHTML = heartHTML(id, d ? d.name : "destinations", false);
    });

  updateWishlistCount();
  renderSidebar();
  if (typeof renderWishlist === "function") renderWishlist();
});

const wishlistGrid = document.getElementById("wishlist-grid");
const emptyWishlist = document.getElementById("empty-wishlist");

function renderWishlist() {
  if (!wishlistGrid) return;

  const savedIds = getWishlist();
  const list = destinations.filter(function (d) {
    return savedIds.includes(d.id);
  });

  wishlistGrid.innerHTML = list.map(cardHTML).join("");
  if (emptyWishlist) {
    emptyWishlist.style.display = list.length === 0 ? "block" : "none";
  }
}

renderWishlist();

document.addEventListener("click", function (e) {
  if (e.target.closest("[data-save-destination]")) return;
  const view = e.target.closest("[data-view-details]");
  if (!view) return;
  location.href = "destination-details.html?id=" + view.dataset.id;
});

const detailsRoot = document.getElementById("details-root");

function renderDetails() {
  if (!detailsRoot) return;

  const id = new URLSearchParams(location.search).get("id");
  const d = destinations.find(function (x) {
    return x.id === id;
  });

  const back = `<a href="index.html#destinations" class="text-sm  p-[20px] font-semibold transition-colors hover:text-[#F86A4B] ">&larr; Back to destinations</a>`;

  if (!d) {
    detailsRoot.innerHTML = `${back} 
    <div class="mt-8 rounded-3xl bg-white p-10 text-center shadow-md">
    <p class="pb-1 font-serif text-2xl font-bold">Destinations not found</p>
    <p class="text-sm text-[#0c313bb2]" >That link doesn't match any of our escapes.</p>
    </div>`;
    return;
  }

  document.title = d.name + " | Solis Escapes";
  const saved = getWishlist().includes(d.id);

  detailsRoot.innerHTML = `
  ${back} 
  <div class="grid gap-8 lg:grid-cols-5">
   <div class="relative overflow-hidden rounded-3xl shadow-sm lg:col-span-3">
   <img src="${d.img}" alt="${d.name}" class="h-[320px] w-full object-cover md:h-[540px]"/>
     <span class="absolute left-4 top-4 rounded-full bg-[#F5F8FA] px-3 py-1 text-sm font-semibold">${d.category}</span>
     <div class="absolute right-4 top-4">${heartHTML(d.id, d.name, saved)}</div>
   </div>

      <div class="lg:col-span-2">
      <h1 class="font-serif text-4xl font-bold md:text-5xl">${d.name}</h1>
      <p class="mt-2 text-[#0c313bb2]">${d.tagline}</p>

      <div class="mt-4 flex items-center gap-2 text-sm">
      <span class="flex gap-[2px] text-xs text-[#FBBF3D]"> 
        <i class="fa fa-star"></i>
        <i class="fa fa-star"></i>
        <i class="fa fa-star"></i>
        <i class="fa fa-star"></i>
        <i class="fa fa-star"></i>
    </span> 
    <b>${d.rating.toFixed(1)}</b>
      <span class="text-[#0c313bb2]">(${d.reviews} reviews)</span>
      </div>

      <div class="mt-5 flex flex-wrap gap-2 text-sm font-medium">
      <span class="rounded-full bg-white px-3 py-1 shadow-sm">${d.days} Days</span>
      <span class="rounded-full bg-white px-3 py-1 shadow-sm">${d.days - 1} Nights</span>
      <span class="rounded-full bg-white px-3 py-1 shadow-sm">${d.region} </span>
      </div>

      <div class="mt-6 rounded-3xl bg-white p-5 shadow-sm">
      <p class="text-sm text-[#0c313bb2]">From</p>
      <p class="text-4xl font-bold" >$${d.price.toLocaleString()}</p>
      <p class="text-sm text-[#0c313bb2]"> Per person , Double occupancy</p>
     <a href="booking.html?destination=${encodeURIComponent(d.name)}" class="mt-4 block rounded-xl bg-[#153C46]
     py-3 text-center font-semibold transition-colors text-white hover:bg-[#F86A4B]">Book this trip</a>
      </div>
     
      <ul class="mt-6 space-y-2 text-sm">
      <li class="flex items-center gap-3"><i class="fa fa-check text-[#F86A4B]"></i>Handpicked stays</li>
      <li class="flex items-center gap-3"><i class="fa fa-check text-[#F86A4B]"></i>Local expert guides</li>
      <li class="flex items-center gap-3"><i class="fa fa-check text-[#F86A4B]"></i>24/7 concierge support</li>
      
      </ul>
      </div>
  </div>`;
}

renderDetails();

function renderGallery() {
  if (!detailsRoot) return;

  const id = new urlSearchParams(location.search).get("id");
  const d = destinations.find(function (x) {
    return x.id === id;
  });
  const photos = gallaries[id];
  if (!d || !photos || !photos.length) return;

  detailsRoot.insertAdjacentHTML(
    "beforeend",
    `<section class="mt-10">
    <h2 class="font-serif text-2xl font-bold">
    More of ${d.name}
    </h2>
    <div class="mt-4 grid grid-cols-1 gap-4 ${photos.length > 1 ? "sm:grid-cols-2" : ""}">
    ${photos
      .map(function (p) {
        return `<img src="${p.src}" alt="${p.alt}" loading="lazy" class="h-64 w-full rounded-3xl object-cover shadow-sm md:h-80"/>`;
      })
      .join("")}
    </div>
    </section>`,
  );
}

renderGallery();

function getTrips() {
  try {
    return JSON.parse(localStorage.getItem("trips")) || [];
  } catch {
    return [];
  }
}

function setTrips(list) {
  try {
    localStorage.setItem("trips", JSON.stringify(list));
  } catch {}
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}

function formatDate(value) {
  const date = new Date(value + "T00:00:00");
  return isNaN(date)
    ? value
    : date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

function findDestination(name) {
  const query = String(name).trim().toLowerCase();
  if (!query) return undefined;

  const exact = destinations.find(function (d) {
    return d.name.toLowerCase() === query;
  });
  if (exact) return exact;

  if (query.length < 3) return undefined;
  const partial = destinations.filter(function (d) {
    return d.name.toLowerCase().includes(query);
  });
  return partial.length === 1 ? partial[0] : undefined;
}

function travelersText(n) {
  return Number(n) + " traveler" + (Number(n) === 1 ? "" : "s");
}

function tripsCardHtml(t) {
  const d = findDestination(t.destination);
  const totalLine =
    t.total != null
      ? `<p>Estimated total $${Number(t.total).toLocaleString()}${t.promo ? " (" + escapeHTML(t.promo) + " applied)" : ""}</p>`
      : "";

  return `
  <div class="overflow-hidden rounded-3xl bg-white shadow-sm">
    ${d ? `<img src="${d.img}" alt="${d.name}" class="h-44 w-full object-cover"/>` : ""} 
    <div class="p-5">
    <p class="text-sm font-semibold text-[#F86A4B]">Booking request</p>
    <h3 class="mt-1 font-serif font-bold text-2xl">${escapeHTML(t.destination)}</h3>
    <p class="mt-1 text-sm text-[#0c313bb2]">${formatDate(t.startDate)} . ${travelersText(t.travelers)}</p>
    <p class="mt-1 text-sm text-[#0c313bb2]">${escapeHTML(t.name)} . ${escapeHTML(t.email)}</p>
    ${totalLine}
    <button type="button" data-remove-trip data-id="${t.id}" class="mt-4 cursor-pointer rounded-xl bg-[#FAF6F0] hover:bg-[#F86A4B] px-4 py-2 text-sm font-semibold transition-colors hover:text-white">
    Cancel trip
    </button>
    </div>                     
  </div>
  `;
}

function tripsSidebarHTML(t) {
  return `
   <div class="rounded-2xl bg-white p-4 shadow-sm">
   <h3 class="truncate font-serif text-lg font-semibold text-[#155060]">${escapeHTML(t.destination)}</h3>
   <p class="text-xs text-slate-500">${formatDate(t.startDate)} . ${travelersText(t.travelers)}</p>
   </div>
  `;
}

const tripLIst = document.getElementById("trip-list");
const emptyTrips = document.getElementById("empty-trips");

function renderTrips() {
  if (!tripLIst) return;
  const trips = getTrips();
  tripLIst.innerHTML = trips.map(tripsCardHtml).join("");
  if (emptyTrips) {
    emptyTrips.style.display = trips.length === 0 ? "block" : "none";
  }
}

renderTrips();

document.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-remove-trip]");
  if (!btn) return;
  setTrips(
    getTrips().filter(function (t) {
      return t.id !== btn.dataset.id;
    }),
  );
  renderTrips();
  renderSidebar();
});

function getTotal(d, travelers, code) {
  let total = d.price * travelers;
  if (code === PROMO_CODE) {
    total = Math.max(0, total - PROMO_DISCOUNT);
  }
  return total;
}

const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
  const estimateBox = document.getElementById("price-estimate");
  const message = document.getElementById("booking-message");
  const destinationOptions = document.getElementById("destination-options");

  if (destinationOptions) {
    destinationOptions.innerHTML = destinations
      .map(function (d) {
        return `<option value="${escapeHTML(d.name)}"></option>`;
      })
      .join("");
  }

  const wanted = new URLSearchParams(location.search).get("destination");
  if (wanted) bookingForm.elements["destination"].value = wanted;

  bookingForm.elements["startDate"].min = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60000,
  )
    .toISOString()
    .slice(0, 10);

  function showMessage(text, ok) {
    message.textContent = text;
    message.className =
      "text-center text-sm font-semibold " +
      (ok ? "text-emerald-600" : "text-[#F86A4B]");
  }

  function updateEstimate() {
    const d = findDestination(bookingForm.elements["destination"].value);
    const travelers = Number(bookingForm.elements["travelers"].value);
    const start = bookingForm.elements["startDate"].value;
    const code = bookingForm.elements["promo"].value.trim().toUpperCase();

    if (!d || !(travelers >= 1)) {
      estimateBox.textContent = "Pick a destination to see your estimate.";
      return;
    }

    let text = `${d.days} days / ${d.days - 1} nights . Estimated total $${getTotal(d, travelers, code).toLocaleString()}`;
    if (code === PROMO_CODE) text += ` (${PROMO_CODE} applied)`;
    else if (code) text += " (promo code not recognized)";

    if (start) {
      const end = new Date(start + "T00:00:00");
      end.setDate(end.getDate() + d.days - 1);
      text += `. Trip ends ${end.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
    }
    estimateBox.textContent = text;
  }

  bookingForm.addEventListener("input", updateEstimate);
  updateEstimate();

  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(bookingForm));
    const d = findDestination(data.destination);

    if (!d) {
      showMessage("Choose a destination from the list.", false);
      return;
    }

    const travelers = Number(data.travelers);
    const code = data.promo.trim().toUpperCase();

    const trip = {
      id: "trips-" + Date.now(),
      destination: d.name,
      startDate: data.startDate,
      travelers: travelers,
      name: data.name.trim(),
      email: data.email.trim(),
      promo: code === PROMO_CODE ? code : "",
      total: getTotal(d, travelers, code),
    };

    setTrips([...getTrips(), trip]);

    const saved = getTrips().some(function (t) {
      return t.id === trip.id;
    });
    if (!saved) {
      showMessage(
        "we couldn't save your booking in this browser. Please allow site storage and try again.",
        false,
      );
      return;
    }

    showMessage("Booking request sent! Taking you to your trips...", true);
    bookingForm.querySelector('button[type="submit"]').disabled = true;
    setTimeout(function () {
      location.href = "trips.html";
    }, 1200);
  });
}

function dealCardHTML(deal) {
  const d = destinations.find(function (x) {
    return x.id === deal.id;
  });
  if (!d) return "";
  const saving = deal.was - d.price;

  return `
  <article class="grid overflow-hidden rounded-3xl border border-[#00000013] bg-white transition-shadow duration-300 hover:shadow-2xl md:grid-cols-5">
  
  <div class="relative md:col-span-2">
    <img src="${d.img}" alt="${d.name}" class="h-[240px] w-full object-cover md:h-[330px] "/>
    <span class="absolute left-4 top-4 rounded-full px-3 py-1 text-sm font-semibold text-white shadow-md ${deal.labelColor}">${deal.label}</span>
  </div>


  <div class="flex flex-col justify-between gap-6 p-6 md:col-span-3">
    <div>
   <p class="text-sm font-semibold text-[#F86A4B]">${d.days} Days . ${d.region}</p>
   <h2 class="mt-1 font-serif text-2xl font-bold md:text-3xl">${d.name}</h2>
   <p class="mt-2 text-[#0c313bb2]">${d.tagline}</p>
   <p class="mt-3 flex items-center gap-2 text-sm font-semibold">
   <i class="fa fa-check text-[#F86A4B]"></i>${deal.perk}
   </p>
 </div>

   <div class="flex flex-wrap items-end justify-between gap-4">
   <div>
   <p class="text-sm text-[#0c313bb2]">Was <span class="line-through">$${deal.was.toLocaleString()}</span> </p>
   <p class="text-3xl font-bold">$${d.price.toLocaleString()}</p>
   <p  class="text-sm font-semibold text-[#F86A4B]"> you save $${saving.toLocaleString()}</p>
   </div>
     <div class="flex gap-3">
     <button type="button" data-view-details
      data-id="${d.id}" 
      class="cursor-pointer rounded-xl bg-[#FAF6F0] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#153C46] hover:text-white">View details</button>
     <a href="booking.html?destination=${encodeURIComponent(d.name)}" class="rounded-xl bg-[#FAF6F0] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#F86A4B]">Book this deal</a>
     </div>
    </div>
   </div>
  </article>`;
}
const dealList = document.getElementById("deal-list");
if (dealList) {
  dealList.innerHTML = deals.map(dealCardHTML).join("");
}

const dealDays = document.getElementById("deal-days");
const dealHours = document.getElementById("deal-hours");
const dealMins = document.getElementById("deal-mins");
const dealSecs = document.getElementById("deal-secs");

if (dealDays && dealHours && dealMins && dealSecs) {
  const DEAL_WINDOW_MS = 48 * 60 * 60 * 1000;

  function getDealEnd() {
    let end = 0;
    try {
      end = Number(localStorage.getItem("dealEnd")) || 0;
    } catch {}
    if (end <= Date.now()) {
      end = Date.now() + DEAL_WINDOW_MS;
      try {
        localStorage.setItem("dealEnd", String(end));
      } catch {}
    }
    return end;
  }
  let dealEnd = getDealEnd();

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tickCountdown() {
    let left = dealEnd - Date.now();
    if (left <= 0) {
      dealEnd = getDealEnd();
      left = dealEnd - Date.now();
    }
    const totalSecs = Math.floor(left / 1000);
    dealDays.textContent = pad(Math.floor(totalSecs / 86400));
    dealHours.textContent = pad(Math.floor((totalSecs % 86400) / 3600));
    dealMins.textContent = pad(Math.floor((totalSecs % 3600) / 60));
    dealSecs.textContent = pad(totalSecs % 60);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);
}

const copyPromoBtn = document.getElementById("copy-promo-btn");
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise(function (resolve, reject) {
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    const ok = document.execCommand("copy");
    box.remove();
    ok ? resolve() : reject(new Error("copy failed"));
  });
}

function setCopyIcon(iconName) {
  const current = copyPromoBtn.lastElementChild;
  if (!current) return;
  current.outerHTML = `<i id="copy-icon" class="fa ${iconName} bg-[#ffffffc4] text-[#00000098] p-[5px] rounded-lg "></i>`;
}

if (copyPromoBtn) {
  copyPromoBtn.addEventListener("click", function () {
    copyText(PROMO_CODE)
      .then(function () {
        setCopyIcon("fa-check");
        setTimeout(function () {
          setCopyIcon("fa-copy");
        }, 2000);
      })
      .catch(function () {});
  });
}

const blogButtons = document.querySelectorAll(".blog-filter-btn");
const blogPosts = document.querySelectorAll(".journal-post");

if (blogButtons.length && blogPosts.length) {
  blogButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const topic = btn.dataset.topic;

      blogButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("bg-[#153C46]", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("text-[#155060]", !active);
      });

      blogPosts.forEach(function (post) {
        post.hidden = topic !== "All" && post.dataset.topic !== topic;
      });
    });
  });
}

const newsletterEmail = document.getElementById("newsletter-email");
const newsletterSubmit = document.getElementById("newsletter-submit");
const newsletterMessage = document.getElementById("newsletter-message");

if (newsletterEmail && newsletterSubmit && newsletterMessage) {
  function showNewsletterMessage(text, ok) {
    newsletterMessage.textContent = text;
    newsletterMessage.className =
      " text-sm font-medium " + (ok ? "text-emerald-300" : "text-[#F86A4B]");
  }
  function joinNewsletter() {
    const email = newsletterEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNewsletterMessage("Please enter a valid email address", false);
      return;
    }

    try {
      const list = JSON.parse(localStorage.getItem("newsletter")) || [];
      if (!list.includes(email)) list.push(email);
      localStorage.setItem("newsletter", JSON.stringify(list));
    } catch {}
    newsletterEmail.value = "";
    showNewsletterMessage("Thank you! You're on the list.", true);
  }

  newsletterSubmit.addEventListener("click", joinNewsletter);
  newsletterEmail.addEventListener("keydown", function (e) {
    if (e.key === "Enter") joinNewsletter();
  });
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const contactStatus = document.getElementById("contact-status");
  const contactFields = ["name", "email", "message"].map(function (key) {
    return {
      key: key,
      input: document.getElementById("contact-" + key),
      error: document.getElementById("contact-" + key + "-error"),
    };
  });

  function setContractError(field, text) {
    field.error.textContent = text;
    field.input.setAttribute("aria-invalid", text ? "true" : "false");
    field.input.classList.toggle("border-[#d6391b]", Boolean(text));
  }

  function contactProblem(key, value) {
    if (key === "name" && value.length < 2) return "Please enter your name.";
    if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Please enter a valid email address.";
    }
    if (key === "message" && value.length < 10) {
      return "Please enter a message (at least 10 characters).";
    }
    return "";
  }

  contactFields.forEach(function (field) {
    field.input.addEventListener("input", function () {
      if (field.error.textContent) {
        setContractError(
          field,
          contactProblem(field.key, field.input.value.trim()),
        );
      }
    });
  });

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let firstBad = null;
    contactFields.forEach(function (field) {
      const problem = contactProblem(field.key, field.input.value.trim());
      setContractError(field, problem);
      if (problem && !FirstBad) firstBad = field;
    });

    if (firstBad) {
      contactStatus.textContent = "Please fix the highlighted fields";
      contactStatus.className = "text-sm font-semibold text-[#d6391b]";
      firstBad.input.focus();
      return;
    }

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();

    try {
      const saved = JSON.parse(localStorage.getItem("message")) || [];
      saved.push({
        id: "msg-" + Date.now(),
        name: name,
        email: email,
        topic: document.getElementById("contact-topic").value,
        message: document.getElementById("contact-message").value.trim(),
        sentAt: new Date().toISOString(),
      });
      localStorage.setItem("messages", JSON.stringify(saved));
    } catch {
      contactStatus.textContent =
        " We couldn't send your message in this browser. Please allow site storage try again.";
      contactStatus.className = "text-sm  font-semibold text-[#d6391b]";
      return;
    }
    contactForm.reset();
    contactStatus.textContent =
      "Thanks, " +
      name +
      "! Your messages is on its way. we,ll reply to " +
      email +
      ".";
    contactStatus.className = "text-sm font-semibold text-emerald-700";
  });
}

function openFaqFromHash() {
  if (!location.hash) return;
  const target = document.getElementById(
    decodeURIComponent(location.hash.slice(1)),
  );
  if (target && target.tagName === "DETAILS") {
    target.open = true;
    target.scrollIntoView({ block: "center" });
  }
}

openFaqFromHash();
window.addEventListener("hashchange", openFaqFromHash);
