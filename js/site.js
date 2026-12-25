// Shared ticker
document.body.insertAdjacentHTML("beforeend", `
<section class="site-ticker" aria-label="Mountain news and location">
  <div class="ticker-text site-ticker-track" id="datetime">
    <span class="site-ticker-news">
      <span class="site-ticker-label">Mountain News:</span>
      <span id="ticker-news">Check weather and avalanche forecasts before every high-altitude climb</span>
    </span>
    <span class="site-ticker-location">
      <span class="site-ticker-label">Location:</span>
      <span id="ticker-location">Not shared</span>
      <button class="btn btn-sm btn-outline-light" id="ticker-location-button" type="button">Share my location</button>
    </span>
  </div>
</section>`);

const tickerNews = document.getElementById("ticker-news");
const tickerLocation = document.getElementById("ticker-location");
const tickerLocationButton = document.getElementById("ticker-location-button");

const mountainNews = [
    "Check weather and avalanche forecasts before every high-altitude climb",
    "Carry the right gear, navigation tools, and emergency supplies",
    "Acclimatize gradually to reduce the risk of altitude sickness",
    "Tell someone your route and expected return time",
    "Leave no trace and protect mountain habitats"
];

setInterval(() => {
    tickerNews.textContent = mountainNews[Math.floor(Math.random() * mountainNews.length)];
}, 5000);

tickerLocationButton.addEventListener("click", () => {
    if (!navigator.geolocation) {
        tickerLocation.textContent = "Location is not supported.";
        return;
    }

    tickerLocation.textContent = "Waiting for permission...";
    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude.toFixed(4);
        const lon = position.coords.longitude.toFixed(4);
        tickerLocation.innerHTML = `${lat}, ${lon}
            <a class="site-ticker-link" target="_blank" rel="noopener noreferrer"
            href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}">View map</a>`;
    }, error => {
        tickerLocation.textContent = error.code === 1
            ? "Location permission was denied."
            : "Location is unavailable.";
    });
});

// Visitor counter
const visitorCount = document.getElementById("count") || document.getElementById("visitor-count");

if (visitorCount) {
    let visits = Number(localStorage.getItem("visitorCount")) || 0;
    visits++;
    localStorage.setItem("visitorCount", visits);
    visitorCount.textContent = visits.toLocaleString();
}

// Open map from a page button
const locationButton = document.getElementById("find-location");

if (locationButton) {
    locationButton.addEventListener("click", () => {
        const result = document.getElementById("location-result");

        if (!navigator.geolocation) {
            result.textContent = "Location is not supported.";
            return;
        }

        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            result.innerHTML = `<a target="_blank" rel="noopener noreferrer"
                href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}">
                Open your location in OpenStreetMap</a>`;
        }, () => {
            result.textContent = "Location permission or availability is missing.";
        });
    });
}

// Gallery video
const galleryVideo = document.getElementById("galleryHeroVideo");
const galleryVideoButton = document.getElementById("galleryHeroVideoToggle");

if (galleryVideo && galleryVideoButton) {
    const updateVideoButton = () => {
        galleryVideoButton.textContent = galleryVideo.paused ? "Play" : "Pause";
    };

    galleryVideoButton.addEventListener("click", () => {
        galleryVideo.paused ? galleryVideo.play() : galleryVideo.pause();
    });
    galleryVideo.addEventListener("play", updateVideoButton);
    galleryVideo.addEventListener("pause", updateVideoButton);
    updateVideoButton();
}

// Gallery image modal
const galleryModal = document.getElementById("galleryModal");

galleryModal?.addEventListener("show.bs.modal", event => {
    const button = event.relatedTarget;
    const image = document.getElementById("galleryModalImage");
    const caption = document.getElementById("galleryModalCaption");
    const path = button.getAttribute("data-image");
    const text = button.getAttribute("data-caption");

    image.src = path;
    image.alt = text;
    caption.textContent = text;
});

// Climbing style modal
const styleModal = document.getElementById("styleDetailsModal");

styleModal?.addEventListener("show.bs.modal", event => {
    const card = event.relatedTarget.closest(".card");
    document.getElementById("styleDetailsTitle").textContent =
        card.querySelector(".card-body h3").textContent;
    document.getElementById("styleDetailsText").textContent =
        card.querySelector(".card-text").textContent;
});

// Contact form
const contactForm = document.getElementById("contact-form");

contactForm?.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = data.get("subject");
    const body = `Name: ${data.get("name")}
Email: ${data.get("email")}

${data.get("message")}`;

    document.getElementById("contact-status").textContent =
        "Your email app should open with the message ready to send.";
    window.location.href = `mailto:abdullah.arin756@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
