async function test() {
    
    const filters = new URLSearchParams({
        DATABASE_ID: 'WB_WDI',
        INDICATOR: 'WB_WDI_SP_POP_TOTL',
        REF_AREA: document.getElementById('country').value,
        
    });
    const url = `https://data360api.worldbank.org/data360/data?${filters}`
    const response = await fetch(url);
    const { value } = await response.json();
    const data = value
    .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
    .slice(-10);
    let value_chart;
    for (let i = 0; i<5; i++) {
    console.log(data[i].OBS_VALUE);
    }
    
    const existing_chart = Chart.getChart('test_graph');
    if (existing_chart) {
        existing_chart.destroy();
    }
    const html_chart = document.getElementById('test_graph');
    
    value_chart = new Chart(html_chart, {
        type: 'line',
        data: {
            labels: [data[0].TIME_PERIOD, data[1].TIME_PERIOD,data[2].TIME_PERIOD,data[3].TIME_PERIOD,data[4].TIME_PERIOD,data[5].TIME_PERIOD,data[6].TIME_PERIOD,data[7].TIME_PERIOD,data[8].TIME_PERIOD,data[9].TIME_PERIOD],
            datasets: [{
                label: 'Australian Population',
                data: [data[0].OBS_VALUE,data[1].OBS_VALUE,data[2].OBS_VALUE,data[3].OBS_VALUE,data[4].OBS_VALUE,data[5].OBS_VALUE,data[6].OBS_VALUE,data[7].OBS_VALUE,data[8].OBS_VALUE,data[9].OBS_VALUE],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true}
            }
        }
    });
}   

