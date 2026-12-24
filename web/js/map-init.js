// /js/map-init.js
document.addEventListener("DOMContentLoaded", function() {
    const mapContainer = document.getElementById("map");
    if (!mapContainer) return;

    let map;
    let currentType = 'roadmap';
    let markersData = window.mapMarkers || [];
    let mapCenter = window.mapCenter || { lat: 0, lng: 0 };
    let mapZoom = window.mapZoom || 12;

    function initMap() {
        // --- Initialize Google Map ---
        map = new google.maps.Map(mapContainer, {
            zoom: mapZoom,
            center: mapCenter,
            streetViewControl: false,
            fullscreenControl: false,
            mapTypeControl: false,
            mapTypeId: currentType,
            styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }]
        });

        const popups = [];

        // --- Custom popup class using OverlayView ---
        class Popup extends google.maps.OverlayView {
            constructor(position, content) {
                super();
                this.position = position;
                this.content = content;
            }
            onAdd() {
                this.div = document.createElement('div');
                this.div.className = 'custom-popup';
                this.div.style.position = 'absolute';
                this.div.style.transform = 'translate(-50%, -100%)';
                this.div.innerHTML = this.content;
                this.getPanes().floatPane.appendChild(this.div);
            }
            draw() {
                const projection = this.getProjection();
                const pos = projection.fromLatLngToDivPixel(this.position);
                if (pos) {
                    this.div.style.left = pos.x + 'px';
                    this.div.style.top = pos.y - 10 + 'px';
                }
            }
            onRemove() {
                if (this.div) {
                    this.div.parentNode.removeChild(this.div);
                    this.div = null;
                }
            }
        }

        // --- Add all markers ---
        markersData.forEach((m) => {
            const marker = new google.maps.Marker({
                position: { lat: m.lat, lng: m.lng },
                map: map,
                title: m.title,
                icon: {
                    url: m.image,
                    scaledSize: new google.maps.Size(35, 35)
                }
            });

            const popupContent = `
                <div style="
                    min-width: 220px;
                    max-width: 280px;
                    background: #fff;
                    border-radius: 12px;
                    padding: 14px;
                    box-shadow: 0 6px 20px rgba(0,0,0,0.25);
                    font-family: sans-serif;
                    font-size: 0.9rem;
                    color: #000;
                    text-align: center;
                    position: relative;
                ">
                    <div style="font-weight:600; font-size:1rem; margin-bottom:6px;">${m.title}</div>
                    <div style="font-size:0.85rem; margin-bottom:5px;">${m.address}</div>
                    <div style="font-size:0.75rem; color:#555;">Lat: ${m.lat}<br>Lng: ${m.lng}</div>
                    <div style="
                        position:absolute;
                        bottom:-10px;
                        left:50%;
                        transform:translateX(-50%);
                        width:0; height:0;
                        border-left:10px solid transparent;
                        border-right:10px solid transparent;
                        border-top:10px solid #fff;
                    "></div>
                </div>
            `;

            const popup = new Popup(new google.maps.LatLng(m.lat, m.lng), popupContent);
            popups.push(popup);

            // Open popup on marker click
            marker.addListener("click", () => {
                popups.forEach(p => p.setMap(null));
                popup.setMap(map);
            });
        });

        // Close popups when clicking on map
        map.addListener("click", () => popups.forEach(p => p.setMap(null)));

        // --- Map type toggle button ---
        const btn = document.getElementById("btnToggleMapType");
        const icon = btn?.querySelector("i");

        if (btn && icon) {
            btn.addEventListener("click", function() {
                currentType = (currentType === 'roadmap') ? 'hybrid' : 'roadmap';
                map.setMapTypeId(currentType);
                icon.className = (currentType === 'roadmap') ? 'bi bi-eye' : 'bi bi-eye-fill';
                icon.style.color = '#6c757d';
            });
        }
    }

    // --- Load Google Maps script dynamically ---
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${window.googleApiKey}`;
    script.onload = initMap;
    document.head.appendChild(script);
});