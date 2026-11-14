async function test() {
    
    const filters = new URLSearchParams({
        DATABASE_ID: 'WB_WDI',
        INDICATOR: 'WB_WDI_SP_POP_TOTL',
        REF_AREA: 'AUS',
        TIME_PERIOD: '2022'
        
    });
    const url = `https://data360api.worldbank.org/data360/data?${filters}`

    const response = await fetch(url);
    const data = await response.json();
    console.log(data.value[0].OBS_VALUE);
}   