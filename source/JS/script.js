// ==============================
// Testimonials slider elements
// ==============================

// Slider track container
const track = document.getElementById("tTrack");

// Navigation buttons
const prev = document.getElementById("tPrev");
const next = document.getElementById("tNext");

// Dots container
const dotsWrap = document.getElementById("tDots");

// All testimonial cards
const cards = Array.from(track.querySelectorAll(".t-card"));

// ==============================
// Create navigation dots
// ==============================

// Generate dots based on number of cards
cards.forEach((_, i) => {
  const b = document.createElement("button");

  // Set active dot for the first card
  b.className = "t-dot" + (i === 0 ? " is-active" : "");
  b.type = "button";

  // Scroll to selected card on dot click
  b.addEventListener("click", () => scrollToIndex(i));

  dotsWrap.appendChild(b);
});

// Store dots in array for easier manipulation
const dots = Array.from(dotsWrap.querySelectorAll(".t-dot"));

// ==============================
// Slider helper functions
// ==============================

// Scroll slider to a specific card index
function scrollToIndex(i) {
  cards[i].scrollIntoView({
    behavior: "smooth",
    inline: "start",
    block: "nearest",
  });

  setActive(i);
}

// Set active state for dots
function setActive(i) {
  dots.forEach((d) => d.classList.remove("is-active"));
  if (dots[i]) dots[i].classList.add("is-active");
}

// Find the card closest to current scroll position
function getClosestIndex() {
  const left = track.scrollLeft;
  let closest = 0;
  let min = Infinity;

  cards.forEach((card, i) => {
    const x = card.offsetLeft;
    const dist = Math.abs(x - left);

    if (dist < min) {
      min = dist;
      closest = i;
    }
  });

  return closest;
}

// ==============================
// Navigation buttons logic
// ==============================

// Scroll to previous card
prev.addEventListener("click", () => {
  const i = getClosestIndex();
  scrollToIndex(Math.max(0, i - 1));
});

// Scroll to next card
next.addEventListener("click", () => {
  const i = getClosestIndex();
  scrollToIndex(Math.min(cards.length - 1, i + 1));
});

// ==============================
// Update active dot on manual scroll
// ==============================

// Throttle scroll event for better performance
let t;

track.addEventListener("scroll", () => {
  clearTimeout(t);
  t = setTimeout(() => {
    setActive(getClosestIndex());
  }, 80);
});

// ==============================
// Scroll Reveal animations
// ==============================

// Elements that should appear on scroll
const revealItems = document.querySelectorAll(".reveal");

// Intersection Observer for reveal animation
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // When element enters viewport
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        // Stop observing once revealed
        io.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15, // Trigger when 15% of element is visible
  }
);

// Observe all reveal elements
revealItems.forEach((el) => io.observe(el));
