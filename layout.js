(function () {
  const links = [
    { href: "destination.html", label: "Destinations" },
    { href: "trips.html", label: "Trips" },
    { href: "deals.html", label: "Deals" },
    { href: "blog.html", label: "Blog" },
  ];

  const page = location.pathname.split("/").pop() || "index.html";
  function isCurrent(href) {
    if (href === "destination.html") {
      return page === "destination.html" || page === "destination-details.html";
    }
    return page === href;
  }

  const header = document.getElementById("site-header");
  if (header) {
    header.className =
      "relative z-50 border-b border-[#ffffff15] bg-[#153C46] text-white";

    header.innerHTML = `
        <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-[60px]">
        <a href="index.html"  class="leading-tight"> 
        <span class="block font-serif text-2xl font-medium uppercase">
        Solis
        </span>
         <span class="block font-sans text-xs uppercase tracking-widest text-[#ffffffb3] ">
         Escapes
         </span> 
         </a>

       <nav>
         <ul id="site-menu" class="absolute inset-x-0 top-full hidden flex-col gap-4 border-b border-[#ffffff15] bg-[#153C46] px-5 pb-6 pt-4 font-sans font-semibold shadow-xl md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none">
         ${links
           .map(function (l) {
             const current = isCurrent(l.href);
             return `
         <li>
         <a href="${l.href}" ${current ? 'aria-current="page"' : ""} class="transition-colors hover:text-[#F86A4B]
       ${current ? "text-[#F86A4B]" : ""}">${l.label} </a></li>`;
           })
           .join("")}
         <li class="md:hidden">
      <a href="booking.html" class="inline-block rounded-xl bg-[#0A0A50] px-[18px] py-[9px] text-sm font-bold">
    Book Now
    </a>
   </li>
         </ul>
         </nav>

         <div class="flex items-center gap-4 font-sans">
         <a href="booking.html" class="hidden rounded-xl bg-[#0A0A50] px-[18px] py-[9px] text-sm font-bold transition-colors hover:bg-[#060642] md:block ">
         Book Now</a>

         <a href="wishlist.html" aria-label="Saved wishlist" class="relative">
         <i class="far fa-heart rounded-full bg-white p-[10px] text-xl  text-black"></i>
         <span id="wishlist-count" 
         class="absolute -right-2 -top-1 rounded-3xl bg-[#F86A4B] px-2   text-white transition-transform duration-200">0</span>
         </a>

      <button id="site-menu-btn"
       type="button"
       aria-label="Toggle menu"
       aria-expanded="false" class="cursor-pointer flex rounded-xl bg-[#09323D] text-xl outline-none md:hidden">
      <i class="fa fa-navicon p-[10px]"></i>
      </button>
         </div>
        </div> `;
    const menu = document.getElementById("site-menu");
    const menuBtn = document.getElementById("site-menu-btn");

    menuBtn.addEventListener("click", function () {
      const open = menu.classList.toggle("flex");
      menu.classList.toggle("hidden", !open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "mt-16 bg-[#0F172A] text-white";
    footer.innerHTML = `
    <div class="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-[#ffffff96] md:flex-row md:items-center md:justify-between md:px-[60px]">
    <p>&copy; ${new Date().getFullYear()} Solis Escapes Travel Co. All Rights Reserved.</p>
    <p class="flex flex-wrap gap-x-5 gap-y-2">
    <a href="destination.html" class="transition-colors hover:text-[#F86A4B] ">Destinations</a>
    <a href="wishlist.html" class="transition-colors hover:text-[#F86A4B] " >Saved Wishlist</a>
    <a href="trips.html" class="transition-colors hover:text-[#F86A4B] ">Manage Bookings</a>
    </p>
    </div>`;
  }
})();
