// Shared mountain news and location ticker.
document.body.insertAdjacentHTML("beforeend", `
<section class="site-ticker" aria-label="Mountain news and location">
  <div class="ticker-text site-ticker-track" id="datetime" aria-live="off">
    <span class="site-ticker-news">
      <span class="site-ticker-label">Mountain News:</span>
      <span id="ticker-news">Check weather and avalanche forecasts before every high-altitude climb</span>
    </span>
    <span class="site-ticker-location">
      <span class="site-ticker-label">Location:</span>
      <span id="ticker-location" aria-live="polite">Not shared</span>
      <button class="btn btn-sm btn-outline-light" id="ticker-location-button" type="button">Share my location</button>
    </span>
  </div>
</section>`);

var tickerNews = document.getElementById("ticker-news");
var tickerLocation = document.getElementById("ticker-location");
var tickerLocationButton = document.getElementById("ticker-location-button");
var mountainNews = [
    "Check weather and avalanche forecasts before every high-altitude climb",
    "Carry the right gear, navigation tools, and emergency supplies",
    "Acclimatize gradually to reduce the risk of altitude sickness",
    "Tell someone your route and expected return time",
    "Leave no trace and protect mountain habitats"
];

setInterval(function () {
    tickerNews.textContent = mountainNews[Math.floor(Math.random() * mountainNews.length)];
}, 5000);

tickerLocationButton.addEventListener("click", function () {
    if (!navigator.geolocation) {
        tickerLocation.textContent = "Location is not supported.";
        return;
    }

    tickerLocation.textContent = "Waiting for permission...";
    navigator.geolocation.getCurrentPosition(function (position) {
        var lat = position.coords.latitude.toFixed(4);
        var lon = position.coords.longitude.toFixed(4);
        tickerLocation.innerHTML = lat + ", " + lon
            + ' <a class="site-ticker-link" target="_blank" rel="noopener noreferrer"'
            + ' href="https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lon + '#map=15/' + lat + '/' + lon
            + '">View map</a>';
    }, function (error) {
        tickerLocation.textContent = error.code === 1
            ? "Location permission was denied."
            : "Location is unavailable.";
    });
});

// Count and store website visits in browser local storage.
var visitorCount = document.getElementById("count")
    || document.getElementById("visitor-count");

if (visitorCount) {
    try {
        var savedVisits = Number(localStorage.getItem("visitorCount"));

        if (!Number.isFinite(savedVisits) || savedVisits < 0) {
            savedVisits = 0;
        }

        savedVisits += 1;
        localStorage.setItem("visitorCount", String(savedVisits));
        visitorCount.textContent = String(savedVisits);
    } catch (error) {
        visitorCount.textContent = "Unavailable";
        console.warn("The visitor counter needs browser storage permission.", error);
    }
}

// Open an OpenStreetMap view near the visitor's current location.
var locationButton = document.getElementById("find-location");

if (locationButton) {
    locationButton.addEventListener("click", function () {
        var locationResult = document.getElementById("location-result");

        if (!navigator.geolocation) {
            locationResult.textContent = "Location is not supported by this browser.";
            return;
        }

        locationResult.textContent = "Waiting for location permission...";

        navigator.geolocation.getCurrentPosition(
            function (position) {
                var latitude = position.coords.latitude;
                var longitude = position.coords.longitude;
                var mapUrl = "https://www.openstreetmap.org/?mlat="
                    + latitude + "&mlon=" + longitude + "#map=15/" + latitude + "/" + longitude;

                locationResult.innerHTML = "";

                var mapLink = document.createElement("a");
                mapLink.href = mapUrl;
                mapLink.target = "_blank";
                mapLink.rel = "noopener noreferrer";
                mapLink.textContent = "Open your location in OpenStreetMap";
                locationResult.appendChild(mapLink);
            },
            function (error) {
                if (error.code === error.PERMISSION_DENIED) {
                    locationResult.textContent = "Location permission was denied. Allow it in your browser settings to use this feature.";
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    locationResult.textContent = "Your location is currently unavailable. Try again later.";
                } else if (error.code === error.TIMEOUT) {
                    locationResult.textContent = "The location request took too long. Please try again.";
                } else {
                    locationResult.textContent = "The browser could not find your location.";
                }
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
        );
    });
}

// Let visitors pause or resume the decorative gallery hero video.
var galleryHeroVideo = document.getElementById("galleryHeroVideo");
var galleryHeroVideoToggle = document.getElementById("galleryHeroVideoToggle");

if (galleryHeroVideo && galleryHeroVideoToggle) {
    function updateGalleryHeroVideoToggle() {
        var isPlaying = !galleryHeroVideo.paused;

        galleryHeroVideoToggle.textContent = isPlaying ? "Pause" : "Play";
        galleryHeroVideoToggle.setAttribute(
            "aria-label",
            isPlaying ? "Pause background video" : "Play background video"
        );
    }

    galleryHeroVideo.addEventListener("play", updateGalleryHeroVideoToggle);
    galleryHeroVideo.addEventListener("pause", updateGalleryHeroVideoToggle);
    galleryHeroVideoToggle.addEventListener("click", function () {
        if (galleryHeroVideo.paused) {
            galleryHeroVideo.play().catch(function (error) {
                console.warn("The gallery background video could not be played.", error);
            });
        } else {
            galleryHeroVideo.pause();
        }
    });

    updateGalleryHeroVideoToggle();
}

// Show the selected photograph and caption in the Bootstrap gallery modal.
var galleryModal = document.getElementById("galleryModal");

if (galleryModal) {
    galleryModal.addEventListener("show.bs.modal", function (event) {
        var selectedImage = event.relatedTarget;

        if (!selectedImage) {
            return;
        }

        var modalImage = document.getElementById("galleryModalImage");
        var modalCaption = document.getElementById("galleryModalCaption");
        var imagePath = selectedImage.getAttribute("data-image");
        var imageCaption = selectedImage.getAttribute("data-caption");

        modalImage.src = imagePath;
        modalImage.alt = imageCaption;
        modalCaption.textContent = imageCaption;
    });
}

// Populate the climbing-style modal from the card that opened it.
var styleDetailsModal = document.getElementById("styleDetailsModal");

if (styleDetailsModal) {
    styleDetailsModal.addEventListener("show.bs.modal", function (event) {
        var trigger = event.relatedTarget;

        if (!trigger) {
            return;
        }

        var card = trigger.closest(".card");
        var title = card ? card.querySelector(".card-body h3") : null;
        var description = card ? card.querySelector(".card-text") : null;

        if (!title || !description) {
            return;
        }

        document.getElementById("styleDetailsTitle").textContent = title.textContent;
        document.getElementById("styleDetailsText").textContent = description.textContent;
    });
}

// Prepare an email message from the contact form.
var contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var formData = new FormData(contactForm);
        var subject = String(formData.get("subject"));
        var message = "Name: " + formData.get("name")
            + "\nEmail: " + formData.get("email")
            + "\n\n" + formData.get("message");
        var emailLink = "mailto:abdullah.arin756@gmail.com?subject="
            + encodeURIComponent(subject)
            + "&body=" + encodeURIComponent(message);

        document.getElementById("contact-status").textContent =
            "Your email app should open with the message ready to send.";
        window.location.href = emailLink;
    });
}
