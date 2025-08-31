// JS extracted from your provided code 
function generateDailyData(days = 7) {
    const data = [];
    const labels = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        data.push(Math.floor(Math.random() * 100) + 50);
    }
    return { labels, data };
}

// More Chart.js logic from your snippet would go here
