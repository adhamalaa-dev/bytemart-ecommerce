// geo.js — Geolocation Browser API feature

function showLocation() {
    let locationEl = document.getElementById("userLocation");
    if (!locationEl) return;

    // Check if browser supports geolocation
    if (!navigator.geolocation) {
        locationEl.textContent = "Location not supported";
        return;
    }

    locationEl.textContent = "Detecting location...";

    navigator.geolocation.getCurrentPosition(
        // Success callback
        function (position) {
            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            // Reverse geocode using Nominatim (OpenStreetMap)
            fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
                .then(res => res.json())
                .then(data => {
                    let city = data.address.city
                        || data.address.town
                        || data.address.village
                        || data.address.county
                        || "Your Area";
                    let country = data.address.country_code?.toUpperCase() || "";
                    locationEl.textContent = `${city}, ${country}`;
                })
                .catch(() => {
                    // Fallback: show coordinates if reverse geocode fails
                    locationEl.textContent = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
                });
        },
        // Error callback
        function (error) {
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    locationEl.textContent = "Location denied";
                    break;
                case error.POSITION_UNAVAILABLE:
                    locationEl.textContent = "Location unavailable";
                    break;
                default:
                    locationEl.textContent = "Location error";
            }
        },
        // Options
        { timeout: 8000 }
    );
}

// Run on load
showLocation();
