
const secretButton = document.getElementById("secret-button");
const secretMessage = document.getElementById("secret-message");

secretButton.addEventListener("click", function () {

  if (secretMessage.style.display === "block") {
    secretMessage.style.display = "none";
  } else {
    secretMessage.style.display = "block";
    secretMessage.textContent = "Hello, user. Welcome to my world. ✧";
  }

});

// IMAGE LIGHTBOX

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeButton = document.getElementById("lightbox-close");

function openLightbox(image) {
  lightboxImage.src = image.dataset.fullImage || image.src;
  lightboxImage.alt = image.alt;
  lightboxImage.classList.add("visible");

  lightboxCaption.textContent = image.alt;

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.classList.remove("visible");
  lightboxImage.removeAttribute("src");
}

document.addEventListener("click", function(event) {
  const image = event.target.closest(".zoomable-image");

  if (image) {
    openLightbox(image);
  }
});

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function(event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

// ENTRANCE PAGE

const entrancePage = document.getElementById("entrance-page");
const siteContent = document.getElementById("site-content");

const enterButton = document.getElementById("enter-button");

enterButton.addEventListener("click", function() {

  entrancePage.style.display = "none";
  siteContent.classList.add("visible");

  window.scrollTo(0, 0);

});

// RANDOM WELCOME MESSAGE

const welcomeMessages = [
  {
    title: "HELLO, USER.",
    description: "Your signal has been received."
  },
  {
    title: "WELCOME BACK.",
    description: "A fragment of your soul is safe here."
  },
  {
    title: "CONNECTION ESTABLISHED.",
    description: "You have reached the right place."
  },
  {
    title: "ARE YOU STILL THERE?",
    description: "The monitor has been watching."
  },
  {
    title: "SIGNAL DETECTED.",
    description: "Someone has entered the system."
  },
  {
    title: "GOOD EVENING, USER.",
    description: "The world is still waiting for you."
  },
  {
    title: "ACCESS GRANTED.",
    description: "Welcome to your personal space."
  }
];

const randomMessage = welcomeMessages[
  Math.floor(Math.random() * welcomeMessages.length)
];

document.getElementById("welcome-title").textContent =
  randomMessage.title;

document.getElementById("welcome-description").textContent =
  randomMessage.description;

  // SIGMO TOTAL VISITORS
async function loadVisitorCount() {
  const numberElement = document.getElementById("visitor-number");

  if (!numberElement) return;

  try {
    const response = await fetch(
      "https://sigmoservice.goatcounter.com/counter/TOTAL.json"
    );

    if (!response.ok) throw new Error("Counter unavailable");

    const data = await response.json();

    numberElement.textContent = data.count;
  } catch (error) {
    numberElement.textContent = "UNKNOWN";
    console.error("GoatCounter:", error);
  }
}

loadVisitorCount();

// GREETING CARD FLIP

const greetingFlipCard =
    document.getElementById("greeting-flip-card");

if (greetingFlipCard) {
    greetingFlipCard.addEventListener("click", () => {
        greetingFlipCard.classList.toggle("flipped");
    });
}