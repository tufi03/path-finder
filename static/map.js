// ----------------------------
// INIT MAP
// ----------------------------
let map = L.map('map').setView([52.52, 13.405], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

// ----------------------------
// STATE
// ----------------------------
let start = null;
let end = null;
let line = null;

// ----------------------------
// CLICK HANDLER
// ----------------------------
map.on("click", function(e) {

    if (!start) {
        start = e.latlng;
        L.marker(start).addTo(map).bindPopup("Start").openPopup();
    } 
    else if (!end) {
        end = e.latlng;
        L.marker(end).addTo(map).bindPopup("End").openPopup();

        fetchRoute();
    }
});

// ----------------------------
// FETCH ROUTE FROM FLASK
// ----------------------------
function fetchRoute() {

    fetch(`/route?start_lat=${start.lat}&start_lng=${start.lng}&end_lat=${end.lat}&end_lng=${end.lng}`)
        .then(res => res.json())
        .then(data => {

            console.log("ROUTE DATA:", data);

            alert(
                `Distance: ${data.distance_km} km\nDuration: ${data.duration_min} min`
            );

            if (line) {
                map.removeLayer(line);
            }

            // IMPORTANT: swap lng/lat → lat/lng
            line = L.polyline(
                data.path.map(p => [p[1], p[0]]),
                { color: "blue", weight: 4 }
            ).addTo(map);

            map.fitBounds(line.getBounds());
        });
}