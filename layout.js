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
        <span>
         <span class="block font-sans text-xs uppercase tracking-widest text-[#ffffffb3] ">
         Escapes
         </span> 
         </a>

       <nav>
         <ul>
         ${links
           .map(function (l) {
             const current = isCurrent(l.href);
             return `
         <li>
         <a href="${l.href}" ${current ? 'aria-current ="page"' : ""} class="transition-colors hover:text-[#F86A4B]
       ${current ? "text-[#F86A4B]" : ""} "> </a></li>`;
           })
           .join("")}
         <li class="md:hidden">
      <a href="booking.html" class="inline-block rounded-xl bg-[#F86A4B] px-[18px] py-[9px] text-sm font-bold">
    Book Now
    </a>
   </li>
         </ul>
         </nav>

         <div class="flex items-center gap-4 font-sans">
         <a href="booking.html" class="hidden rounded-xl bg-[#F86A4B] px-[18px] py-[9px] text-sm font-bold transition-colors hover:bg-[#ff5832] md:block ">
         Book Now</a>
         </div>
        </div>
        `;
  }
});
