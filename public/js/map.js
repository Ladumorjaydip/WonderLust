// map.js
const mapElement = document.getElementById('map');

// Read variables passed via data attributes from show.ejs
const mapCoordinates = JSON.parse(mapElement.dataset.coordinates || '[28.6139, 77.2090]');
const mapApiKey = mapElement.dataset.apiKey;
const mapLocationInfo = mapElement.dataset.location;

// Initialize the map with default or DB coordinates
const map = L.map('map').setView(mapCoordinates, 10);

// Add the tile layer
L.tileLayer(`https://maps.geoapify.com/v1/tile/osm-carto/{z}/{x}/{y}.png?apiKey=${mapApiKey}`, {
    attribution: 'Powered by <a href="https://www.geoapify.com/" target="_blank">Geoapify</a> | <a href="https://openmaptiles.org/" target="_blank">© OpenMapTiles</a> <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>',
    maxZoom: 20
}).addTo(map);

// Create a marker with default coordinates
const marker = L.marker(mapCoordinates).addTo(map)
    .bindPopup(`<b>${mapLocationInfo}</b>`)
    .openPopup();

// Geocoding is now handled by the backend!
// The mapCoordinates provided by show.ejs already contain the exact location.
