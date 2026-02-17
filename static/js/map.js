let map;

function initializeMap(data) {
    // Remove existing map if present
    if (map) {
        map.remove();
    }

    // Create map centered on world
    map = L.map('map').setView([20, 0], 2);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
        minZoom: 2
    }).addTo(map);

    // Add markers for each country
    data.forEach(country => {
        const sentiment = country.sentiment;
        const color = getSentimentColor(sentiment.label);

        // Create circle marker
        const marker = L.circleMarker(country.latlng, {
            radius: 12,
            fillColor: color,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8,
            zIndexOffset: 1000  // Ensure markers are above tiles
        }).addTo(map);

        // Add popup with country info
        const popupContent = `
            <div class="text-center">
                <img src="${country.flag}" style="width: 60px; height: 40px; object-fit: contain;" class="mb-2"><br>
                <strong>${country.country}</strong><br>
                <span class="badge bg-${getSentimentBadgeClass(sentiment.label)}">
                    ${sentiment.label.toUpperCase()}
                </span><br>
                <small>Score: ${sentiment.score.toFixed(3)}</small><br>
                <small>Articles: ${sentiment.article_count}</small><br>
                <a href="/country/${country.code}" class="btn btn-sm btn-primary mt-2">View Details</a>
            </div>
        `;

        marker.bindPopup(popupContent);

        // Add tooltip on hover
        marker.bindTooltip(country.country, {
            permanent: false,
            direction: 'top',
            offset: [0, -10]
        });

        // Add click handler for direct navigation
        marker.on('click', () => {
            window.location.href = `/country/${country.code}`;
        });
    });
}

function getSentimentColor(label) {
    const colors = {
        'positive': '#28a745',
        'neutral': '#ffc107',
        'negative': '#dc3545'
    };
    return colors[label] || '#6c757d';
}

function getSentimentBadgeClass(label) {
    const classes = {
        'positive': 'success',
        'neutral': 'warning',
        'negative': 'danger'
    };
    return classes[label] || 'secondary';
}
