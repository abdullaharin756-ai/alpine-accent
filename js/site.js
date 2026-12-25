// Add one shared live ticker so every page exposes date, time, and optional location.
var ticker = document.createElement("section");
ticker.className = "site-ticker";
ticker.setAttribute("aria-label", "Mountain news and location");

var navbarMenus = document.querySelectorAll(".navbar-nav");

navbarMenus.forEach(function (navbarMenu) {
    if (navbarMenu.querySelector(".group-member-dropdown")) {
        return;
    }

    var dropdownItem = document.createElement("li");
    dropdownItem.className = "nav-item dropdown group-member-dropdown";

    var dropdownToggle = document.createElement("button");
    dropdownToggle.className = "nav-link dropdown-toggle group-member-toggle";
    dropdownToggle.type = "button";
    dropdownToggle.setAttribute("data-bs-toggle", "dropdown");
    dropdownToggle.setAttribute("aria-expanded", "false");
    dropdownToggle.textContent = "Group Member";

    var dropdownMenu = document.createElement("div");
    dropdownMenu.className = "dropdown-menu group-member-menu";

    var members = [
        "Rehan Irfan - ID1728704",
        "Muhammad Abdullah - ID1728691",
        "Muhammad Ahmed Raza - ID1728695",
        "Syed Muhammad Hussain Raza - ID1728698"
    ];

    members.forEach(function (member) {
        var memberName = document.createElement("span");
        memberName.className = "dropdown-item-text";
        memberName.textContent = member;
        dropdownMenu.appendChild(memberName);
    });

    dropdownItem.appendChild(dropdownToggle);
    dropdownItem.appendChild(dropdownMenu);
    navbarMenu.appendChild(dropdownItem);
});

var tickerTrack = document.createElement("div");
tickerTrack.className = "ticker-text site-ticker-track";
tickerTrack.id = "datetime";
tickerTrack.setAttribute("aria-live", "off");

var newsGroup = document.createElement("span");
newsGroup.className = "site-ticker-news";

var newsLabel = document.createElement("span");
newsLabel.className = "site-ticker-label";
newsLabel.textContent = "Mountain News:";
newsGroup.appendChild(newsLabel);

var tickerNews = document.createElement("span");
tickerNews.id = "ticker-news";
tickerNews.textContent = "Check weather and avalanche forecasts before every high-altitude climb";
newsGroup.appendChild(tickerNews);
tickerTrack.appendChild(newsGroup);

var locationGroup = document.createElement("span");
locationGroup.className = "site-ticker-location";

var locationLabel = document.createElement("span");
locationLabel.className = "site-ticker-label";
locationLabel.textContent = "Location:";
locationGroup.appendChild(locationLabel);

var tickerLocation = document.createElement("span");
tickerLocation.id = "ticker-location";
tickerLocation.setAttribute("aria-live", "polite");
tickerLocation.textContent = "Not shared";
locationGroup.appendChild(tickerLocation);

var tickerLocationButton = document.createElement("button");
tickerLocationButton.className = "btn btn-sm btn-outline-light";
tickerLocationButton.id = "ticker-location-button";
tickerLocationButton.type = "button";
tickerLocationButton.textContent = "Share my location";
locationGroup.appendChild(tickerLocationButton);
tickerTrack.appendChild(locationGroup);
ticker.appendChild(tickerTrack);
document.body.appendChild(ticker);

var mountainNews = [
    "Check weather and avalanche forecasts before every high-altitude climb",
    "Carry the right gear, navigation tools, and emergency supplies",
    "Acclimatize gradually to reduce the risk of altitude sickness",
    "Tell someone your route and expected return time",
    "Leave no trace and protect mountain habitats"
];

var newsIndex = 0;

window.setInterval(function () {
    newsIndex = (newsIndex + 1) % mountainNews.length;
    tickerNews.textContent = mountainNews[newsIndex];
}, 5000);

// Request location only after an explicit click, then provide an OpenStreetMap link.
if (tickerLocationButton) {
    tickerLocationButton.addEventListener("click", function () {
        if (!navigator.geolocation) {
            tickerLocation.textContent = "Location is not supported by this browser.";
            return;
        }

        tickerLocationButton.disabled = true;
        tickerLocation.textContent = "Waiting for location permission...";

        navigator.geolocation.getCurrentPosition(
            function (position) {
                var latitude = position.coords.latitude;
                var longitude = position.coords.longitude;
                var coordinates = latitude.toFixed(4) + ", " + longitude.toFixed(4);
                var mapLink = document.createElement("a");

                tickerLocation.textContent = coordinates;
                mapLink.className = "site-ticker-link";
                mapLink.href = "https://www.openstreetmap.org/?mlat="
                    + latitude + "&mlon=" + longitude + "#map=15/" + latitude + "/" + longitude;
                mapLink.target = "_blank";
                mapLink.rel = "noopener noreferrer";
                mapLink.textContent = "View map";
                tickerLocation.appendChild(document.createTextNode(" "));
                tickerLocation.appendChild(mapLink);
                tickerLocationButton.disabled = false;
            },
            function (error) {
                if (error.code === error.PERMISSION_DENIED) {
                    tickerLocation.textContent = "Location permission was denied.";
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    tickerLocation.textContent = "Location is currently unavailable.";
                } else if (error.code === error.TIMEOUT) {
                    tickerLocation.textContent = "The location request timed out.";
                } else {
                    tickerLocation.textContent = "The browser could not find your location.";
                }

                tickerLocationButton.disabled = false;
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
        );
    });
}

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

// Filter the gallery cards by their selected category.
var galleryFilters = document.querySelectorAll("[data-gallery-filter]");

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

galleryFilters.forEach(function (button) {
    button.addEventListener("click", function () {
        var selectedCategory = button.getAttribute("data-gallery-filter");
        var galleryItems = document.querySelectorAll(".gallery-item");

        galleryFilters.forEach(function (filterButton) {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        galleryItems.forEach(function (item) {
            var itemCategory = item.getAttribute("data-category");
            item.hidden = selectedCategory !== "all" && selectedCategory !== itemCategory;
        });
    });
});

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
