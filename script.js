() => {
  "use script";

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [
    ...parent.querySelectorAll(selector),
  ];

  const STORAGE = {
    wishlist: "solisEscapesWishlist",
    bookings: "solisEscapesDemoBookings",
    newsletter: "solisEscapesNewletterDemo",
  };

  function readStorage(Key) {
    try {
      const value = JSON.parse(localStorage.getItem(Key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.warn(`Could not read ${key}:`, error);
      return [];
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`Could not save ${key}:`, error);
      toast("Your browser could not  save that information.");
      return false;
    }
  }

  const money = (amount) => `$${Number(amount).toLocaleString("en-US")}`;
  const clean = (value) =>
    String(value || "")
      .trim()
      .toLowerCase();

  function addMotionStyle() {
    if ($("solis-motion-styles")) return;

    const style = document.createElement("style");
    style.id = "solis-motion-styles";
    style.textContent = `
  @keyframe solisFadeup {
    from {opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform translateY(0); }

    }

    @keyframes solisHeartPop {
     0%, 100% { transform: scale(1.28); }
     45% { transform: scale(1.28); }

    }

    @keyframe solisToastIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity; 1; transform: translateY(0); }

    }

    .solis-hero-enter {
      animation: solisFadeUp . 8s ease both;
    }

    .solis-reveal {
     opacity: 0;
     transform: translateY(24px);
     transition: opacity , 7s ease, transform .7s ease;
    }

    .solis-reveal-solis-visible {
     opacity: 1;
     transform: translateY(0);
    }

    .solis-card-motion {
     transition: transform .35s ease,box-shadow .35s ease;
    }

    .solis-card-motion:hover {
    transform: translateY(-5px);
    }

    .solis-card-motion-img {
    transition: transform 7s ease;
    }

    .solis-card-motion:hover img {
     transform: scale(1.045);
    }

    .solis-heart-pop {
      animation: solisHeartPop .28s ease;
    }

    .solis-toast {
     animaion: solisToastIn .25s ease both;
    }

    button[data-filter].is-active {
     background: #155060 !important;
     color: #fff !important;

    }

    @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after {
      animations-duration: .01ms !important;
      transition-duration: .01ms !important;

     }
    }
    `;

    document.head.appendChild(style);
  }

  function initAnimations() {
    const hero = $("header > div:nth-of-type(2)");

    if (hero) {
      hero.classList.add("solis-hero-enter");
    }

    const cards = $$("#destination-grid > [data-destination-card]");

    cards.forEach((card) => {
      card.classList.add("sois-card-motion");
    });

    const revealItems = [...$$("main section"), ...$$("footer"), ...cards];
    revealItems.forEach((item, index) => {
      item.classList.add("solis-reveal");
      item.style.transitionDelay = `${(index % 6) * 70}ms`;
    });

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => {
        item.classList.add("solis-visible");
      });
      return;
    }
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entries) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("solis-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
  }
};
