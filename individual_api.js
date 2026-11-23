async function individual_country() {

}
function filters(indicator) {
    let chosen_indicator = '';
    if (indicator === 'population'){
        chosen_indicator = 'WB_WDI_SP_POP_TOTL'
    } else if (indicator ==='gdp'){
        chosen_indicator ='WB_WDI_NY_GDP_MKTP_CD'
    } else if (indicator === 'life expectancy') {
        chosen_indicator ='WB_WDI_SP_DYN_LE00_IN'
    } else if (indicator ==='inflation'){
        chosen_indicator='WB_WDI_FP_CPI_TOTL_ZG'
    }
    const filters = new URLSearchParams({
        DATABASE_ID: 'WB_WDI',
        INDICATOR: chosen_indicator,
        REF_AREA: 'AUS',
        
    })
    return filters
}
async function test() {
        //For Population
        indicator = 'population'
        let url = `https://data360api.worldbank.org/data360/data?${filters()}`
        let response = await fetch(url);
        let { value } = await response.json();
        let data = value
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('population').textContent = data[0].OBS_VALUE

        url = `https://data360api.worldbank.org/data360/data?${filters()}`
        response = await fetch(url);
        value = await response.json();
        data = value
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('gdp').textContent = data[0].OBS_VALUE

}