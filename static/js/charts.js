function createSentimentChart(data) {
    // Sort by sentiment score (descending)
    const sortedData = data.sort((a, b) => b.sentiment.score - a.sentiment.score);

    const countries = sortedData.map(d => d.country);
    const scores = sortedData.map(d => d.sentiment.score);
    const colors = sortedData.map(d => getSentimentColor(d.sentiment.label));

    const trace = {
        x: countries,
        y: scores,
        type: 'bar',
        marker: {
            color: colors,
            line: {
                color: 'rgba(0,0,0,0.2)',
                width: 1
            }
        },
        text: scores.map(s => s.toFixed(3)),
        textposition: 'auto',
        hovertemplate: '<b>%{x}</b><br>Score: %{y:.3f}<extra></extra>'
    };

    const layout = {
        title: 'News Sentiment Score by Country',
        xaxis: {
            title: 'Country',
            tickangle: -45
        },
        yaxis: {
            title: 'Sentiment Score',
            range: [-1, 1]
        },
        height: 450,
        margin: {
            b: 100
        },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0.02)',
        showlegend: false
    };

    const config = {
        responsive: true,
        displayModeBar: true
    };

    Plotly.newPlot('sentimentChart', [trace], layout, config);
}

function createCountryCards(data) {
    const container = document.getElementById('countryCards');
    container.innerHTML = '';

    // Sort by sentiment score
    const sortedData = data.sort((a, b) => b.sentiment.score - a.sentiment.score);

    sortedData.forEach(country => {
        const sentiment = country.sentiment;
        const badgeClass = sentiment.label === 'positive' ? 'success' :
                          sentiment.label === 'negative' ? 'danger' : 'warning';

        const cardHTML = `
            <div class="col-md-4 col-lg-3 mb-3">
                <div class="card country-card h-100" onclick="window.location.href='/country/${country.code}'">
                    <div class="card-body text-center">
                        <img src="${country.flag}" style="width: 70px; height: 50px; object-fit: contain;" class="country-flag mb-2">
                        <h6 class="card-title">${country.country}</h6>
                        <span class="badge bg-${badgeClass}">${sentiment.label.toUpperCase()}</span>
                        <p class="mb-1 mt-2"><small><strong>Score:</strong></small></p>
                        <p class="h5 mb-3" style="color: ${getSentimentColor(sentiment.label)}">${sentiment.score.toFixed(3)}</p>
                        <small class="text-muted">Articles: ${sentiment.article_count}</small>
                        <div class="mt-3">
                            <a href="/country/${country.code}" class="btn btn-sm btn-outline-primary">Details →</a>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}

async function loadTrendingTopics() {
    try {
        const response = await fetch('/api/trending');
        const articles = await response.json();

        const container = document.getElementById('trendingArticles');
        container.innerHTML = '';

        if (!articles || articles.length === 0) {
            container.innerHTML = '<p class="text-muted">No trending articles found</p>';
            return;
        }

        // Show top 5 articles
        articles.slice(0, 5).forEach(article => {
            const badgeClass = article.sentiment.label === 'positive' ? 'success' :
                              article.sentiment.label === 'negative' ? 'danger' : 'warning';
            const date = new Date(article.publishedAt).toLocaleDateString();

            const articleHTML = `
                <div class="card mb-3 article-card ${article.sentiment.label}">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div style="flex: 1;">
                                <h6 class="card-title">${article.title}</h6>
                                <small class="text-muted d-block mb-2">
                                    ${article.source} • ${date}
                                </small>
                            </div>
                            <span class="badge bg-${badgeClass} ms-2">${article.sentiment.label}</span>
                        </div>
                        <p class="card-text small text-muted">${article.description || 'No description'}</p>
                        <small class="text-muted">Sentiment Score: ${article.sentiment.score.toFixed(3)}</small>
                        <br>
                        <a href="${article.url}" target="_blank" class="btn btn-sm btn-outline-primary mt-2">Read More</a>
                    </div>
                </div>
            `;

            container.insertAdjacentHTML('beforeend', articleHTML);
        });
    } catch (error) {
        console.error('Error loading trending topics:', error);
        document.getElementById('trendingArticles').innerHTML =
            '<p class="text-danger">Error loading trending articles</p>';
    }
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
