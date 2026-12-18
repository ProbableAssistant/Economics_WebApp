function back() {
    window.location.href = 'Home.html';
}
const iso_translator = {
    Aruba: 'ABW',
    Afghanistan: 'AFG',
    Angola: 'AGO',
    Albania: 'ALB',
    Andorra: 'AND',
    UnitedArabEmirates: 'ARE',
    Argentina: 'ARG',
    Armenia: 'ARM',
    AmericanSamoa: 'ASM',
    AntiguaAndBarbuda: 'ATG',
    Australia: 'AUS',
    Austria:'AUT',
    Azerbaijan:'AZE',
    Burundi:'BDI',
    Belgium:'BEL',
    Benin:'BEN',
    BurkinaFaso:'BFA',
    Bangladesh:'BGD',
    Bulgaria:'BGR',
    Bahrain:'BHR',
    Bahamas:'BHS',
    BosniaAndHerzegovina:'BIH',
    Belarus:'BLR',
    Belize:'BLZ',
    Bermuda:'BMU',
    Bolivia:'BOL',
    Brazil:'BRA',
    Barbados:'BRB',
    Brunei:'BRN',
    Bhutan:'BTN',
    Botswana:'BWA',
    CentralAfricanRepublic:'CAF',
    Canada:'CAN',
    Switzerland:'CHE',
    Chile:'CHL',
    China:'CHN',
    CoteDivoire:'CIV',
    Cameroon:'CMR',
    DemocraticRepublicOfTheCongo:'COD',
    RepublicOfTheCongo:'COG',
    Colombia:'COL',
    Comoros:'COM',
    CaboVerde:'CPV',
    CostaRica:'CRI',
    Cuba:'CUB',
    Curacao:'CUW',
    CaymanIslands:'CYM',
    Cyprus:'CYP',
    Czechia:'CZE',
    Germany:'DEU',
    Djibouti:'DJI',
    Dominica:'DMA',
    Denmark:'DNK',
    DominicanRepublic:'DOM',
    Algeria:'DZA',
    Ecuador:'ECU',
    Egypt:'EGY',
    Eritrea:'ERI',
    Spain:'ESP',
    Estonia:'EST',
    Ethiopia:'ETH',
    Finland:'FIN',
    Fiji:'FJI',
    France:'FRA',
    FaroeIslands:'FRO',
    Micronesia:'FSM',
    Gabon:'GAB',
    UnitedKingdom:'GBR',
    Georgia:'GEO',
    Ghana:'GHA',
    Gibraltar:'GIB',
    Guinea:'GIN',
    Gambia:'GMB',
    GuineaBissau:'GNB',
    EquatorialGuinea:'GNQ',
    Greece:'GRC',
    Grenada:'GRD',
    Greenland:'GRL',
    Guatemala:'GTM',
    Guam:'GUM',
    Guyana:'GUY',
    HongKong:'HKG',
    Honduras:'HND',
    Croatia:'HRV',
    Haiti:'HTI',
    Hungary:'HUN',
    Indonesia:'IDN',
    IsleOfMan:'IMN',
    India:'IND',
    Ireland:'IRL',
    Iran:'IRN',
    Iraq:'IRQ',
    Iceland:'ISL',
    Israel:'ISR',
    Italy:'ITA',
    Jamaica:'JAM',
    Jordan:'JOR',
    Japan:'JPN',
    Kazakhstan:'KAZ',
    Kenya:'KEN',
    Kyrgyzstan:'KGZ',
    Cambodia:'KHM',
    Kiribati:'KIR',
    SaintKittsAndNevis:'KNA',
    SouthKorea:'KOR',
    Kuwait:'KWT',
    Laos:'LAO',
    Lebanon:'LBN',
    Liberia:'LBR',
    Libya:'LBY',
    SaintLucia:'LCA',
    Liechtenstein:'LIE',
    SriLanka:'LKA',
    Lesotho:'LSO',
    Lithuania:'LTU',
    Luxembourg:'LUX',
    Latvia:'LVA',
    Macao:'MAC',
    FrenchSaintMartin:'MAF',
    Morocco:'MAR',
    Monaco:'MCO',
    Moldova:'MDA',
    Madagascar:'MDG',
    Maldives:'MDV',
    Mexico:'MEX',
    MarshallIslands:'MHL',
    NorthMacedonia:'MKD',
    Mali:'MLI',
    Malta:'MLT',
    Myanmar:'MMR',
    Montenegro:'MNE',
    Mongolia:'MNG',
    NorthernMarianaIslands:'MNP',
    Mozambique:'MOZ',
    Mauritania:'MRT',
    Mauritius:'MUS',
    Malawi:'MWI',
    Malaysia:'MYS',
    Namibia:'NAM',
    NewCaledonia:'NCL',
    Niger:'NER',
    Nigeria:'NGA',
    Nicaragua:'NIC',
    Netherlands:'NLD',
    Norway:'NOR',
    Nepal:'NPL',
    Nauru:'NRU',
    NewZealand:'NZL',
    Oman:'OMN',
    Pakistan:'PAK',
    Panama:'PAN',
    Peru:'PER',
    Philippines:'PHL',
    Palau:'PLW',
    PapuaNewGuinea:'PNG',
    Poland:'POL',
    PuertoRico:'PRI',
    NorthKorea:'PRK',
    Portugal:'PRT',
    Paraguay:'PRY',
    Palestine:'PSE',
    FrenchPolynesia:'PYF',
    Qatar:'QAT',
    Romania:'ROU',
    Russia:'RUS',
    Rwanda:'RWA',
    SaudiArabia:'SAU',
    Sudan:'SUD',
    Senegal:'SEN',
    Singapore:'SGP',
    SolomonIslands:'SLB',
    SierraLeone:'SLE',
    ElSalvador:'SLV',
    SanMarino:'SMR',
    Somalia:'SOM',
    Serbia:'SRB',
    SouthSudan:'SSD',
    SaoTomeAndPrincipe:'STP',
    Suriname:'SUR',
    Slovakia:'SVK',
    Slovenia:'SVN',
    Sweden:'SWE',
    Eswatini:'SWZ',
    DutchSaintMartin:'SXM',
    Seychelles:'SYC',
    Syria:'SYR',
    TurksAndCaicosIslands:'TCA',
    Chad:'TCD',
    Togo:'TGO',
    Thailand:'THA',
    Tajikistan:'TJK',
    Turkmenistan:'TKM',
    TimorLeste:'TLS',
    Tonga:'TON',
    TrinidadAndTobago:'TTO',
    Tunisia:'TUN',
    Turkiye:'TUR',
    Tuvalu:'TUV',
    Taiwan:'TWN',
    Tanzania:'TZA',
    Uganda:'UGA',
    Ukraine:'UKR',
    Uruguay:'URY',
    UnitedStates:'USA',
    Uzbekistan:'UZB',
    SaintVincentAndTheGrenadines:'VCT',
    Venezuela:'VEN',
    BritishVirginIslands:'VGB',
    USVirginIslands:'VIR',
    Vietnam:'VNM',
    Vanuatu:'VUT',
    Samoa:'WSM',
    Yemen:'YEM',
    SouthAfrica:'ZAF',
    Zambia:'ZMB',
    Zimbabwe:'ZWE',
    Kosovo:'XKX',
    ChannelIslands:'CHI',
}

const stat_translator = {
    Population: 'WB_WDI_SP_POP_TOTL',
    LifeExpectancy: 'WB_WDI_SP_DYN_LE00_IN',
    GDP: 'WB_WDI_NY_GDP_MKTP_CD',
    Inflation: 'WB_WDI_FP_CPI_TOTL_ZG',
    Electricity: 'WB_WDI_EG_ELC_ACCS_ZS',
    EmissionsPerCapita: 'WB_WDI_EN_GHG_CO2_PC_CE_AR5',
    Internet: 'WB_WDI_IT_NET_USER_ZS',
    DebtPercentage: 'WB_WDI_GC_DOD_TOTL_GD_ZS',
    DebtPercent: 'WB_WDI_GC_DOD_TOTL_GD_ZS',
    Unemployment: 'WB_WDI_SL_UEM_TOTL_ZS',
    GDPRate: 'WB_WDI_NY_GDP_MKTP_KD_ZG',
    PopulationGrowthRate: 'WB_WDI_SP_POP_GROW',
    GDPPerCapita: 'WB_WDI_NY_GDP_PCAP_CD',
    LiteracyRate: 'WB_WDI_SE_ADT_LITR_ZS',
    InfantMortalityRate: 'WB_WDI_SP_DYN_IMRT_IN',
    UrbanPopulationPercent: 'WB_WDI_SP_URB_TOTL_IN_ZS',
    LabourForceParticipationRate: 'WB_WDI_SL_TLF_CACT_ZS',
    EnergyUsePerCapita: 'WB_WDI_EG_USE_PCAP_KG_OE',
    FertilityRate: 'WB_WDI_SP_DYN_TFRT_IN',
    TotalReserves: 'WB_WDI_FI_RES_TOTL_CD',
    Exports: 'WB_WDI_NE_EXP_GNFS_CD',
    Imports: 'WB_WDI_NE_IMP_GNFS_CD',
    GNI: 'WB_WDI_NY_GNP_MKTP_CD',
    GNIPerCapita: 'WB_WDI_NY_GNP_PCAP_CD',
    SavingsPercent: 'WB_WDI_NY_GNS_ICTR_ZS',
    RealInterestRate: 'WB_WDI_FR_INR_RINR',
    SanitationRate: 'WB_WDI_SH_STA_BASS_ZS',
    PopulationDensity: 'WB_WDI_EN_POP_DNST',
    GINI: 'WB_WDI_SI_POV_GINI',
    ExportsToGDP: 'WB_WDI_NE_EXP_GNFS_ZS',
    ImportsToGDP: 'WB_WDI_NE_IMP_GNFS_ZS',
    TaxToGDP: 'WB_WDI_GC_TAX_TOTL_GD_ZS',  
    HealthToGDP: 'WB_WDI_SH_XPD_CHEX_GD_ZS',
}
const database_translater = {
    Population: 'WB_WDI',
    LifeExpectancy: 'WB_WDI',
    GDP: 'WB_WDI',
    Inflation: 'WB_WDI',
    Electricity: 'WB_WDI',
    EmissionsPerCapita: 'WB_WDI',
    Internet: 'WB_WDI',
    DebtPercentage: 'WB_WDI',
    Unemployment: 'WB_WDI',
    GDPRate: 'WB_WDI',
    PopulationGrowthRate: 'WB_WDI',
    GDPPerCapita: 'WB_WDI',
    LiteracyRate: 'WB_WDI',
    InfantMortalityRate: 'WB_WDI',
    UrbanPopulationPercent: 'WB_WDI',
    LabourForceParticipationRate: 'WB_WDI',
    EnergyUsePerCapita: 'WB_WDI',
    FertilityRate: 'WB_WDI',
    TotalReserves: 'WB_WDI',
    Exports: 'WB_WDI',
    Imports: 'WB_WDI',
    GNI: 'WB_WDI',
    GNIPerCapita: 'WB_WDI',
    SavingsPercent: 'WB_WDI',
    RealInterestRate: 'WB_WDI',
    SanitationRate: 'WB_WDI',
    PopulationDensity: 'WB_WDI',
    GINI: 'WB_WDI',
    ExportsToGDP: 'WB_WDI',
    ImportsToGDP: 'WB_WDI',
    TaxToGDP: 'WB_WDI',
    HealthToGDP: 'WB_WDI',
}
async function Population_API() {
    
    const filters = new URLSearchParams({
        DATABASE_ID: database_translater[document.getElementById('stat').value],
        INDICATOR: stat_translator[document.getElementById('stat').value],
        REF_AREA: iso_translator[document.getElementById('country').value]
        
    });
               
    if ((document.getElementById('country').value in  iso_translator) && (document.getElementById('stat').value in stat_translator))  {
        document.getElementById('iserror').textContent = '';
        let data;
        if (document.getElementById('Offline').checked) {
            console.log('Checked');
            const input = document.getElementById('Filesr')
            console.log(input.type, input.files, input.value)
            const files = Array.from(input.files)
            const uploaddata = await Promise.all(
                files.map(async (file) => {
                    const text = await file.text();
                    return {
                        name: file.name,
                        data: JSON.parse(text)
                    }
                }
                )
                )
                console.log(uploaddata)
            const indicator_file = uploaddata.find(f => f.name === (document.getElementById('stat').value + '.json'));
            const country_file = indicator_file.data[document.getElementById('country').value];
            data = Object.entries(country_file)
            .map(([year, val]) => ({
                TIME_PERIOD: year,
                OBS_VALUE: val
            }))
            const indicator_file1 = uploaddata.find(f => f.name === (document.getElementById('stat1').value + '.json'));
            const country_file1 = indicator_file1.data[document.getElementById('country1').value];
            if (!(document.getElementById('country1').value === '' || document.getElementById('stat1').value === '')) {
                data1 = Object.entries(country_file1)
                .map(([year, val]) => ({
                TIME_PERIOD: year,
                OBS_VALUE: val
            }))
            }
                    
            
        } else {
        console.log('Unchecked');
        const url = `https://data360api.worldbank.org/data360/data?${filters}`;
        const response = await fetch(url);
        const { value } = await response.json();
            /*
            let previousdata;
            let rate;
            for (let i = 0; i<11; i++) {
            if (previousdata) {
                rate = ((data[i].OBS_VALUE -previousdata)/previousdata)*100;
                previousdata = data[i].OBS_VALUE;
                data[i].OBS_VALUE = rate;
                console.log(previousdata);
            }else{
                previousdata = data[i].OBS_VALUE;
                console.log(previousdata + 'yay');
            }
            }
            data.shift();
            */
        data = value
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        
        
        
        //for (let i = 0; i<5; i++) {
        //console.log(data[i].OBS_VALUE);
       // }
        
    }
        let value_chart;
        const existing_chart = Chart.getChart('test_graph');
        if (existing_chart) {
            existing_chart.destroy();
        }
        const html_chart = document.getElementById('test_graph');
        const period = document.getElementById('period').value;

        const custom_period_data = data.slice(-period);
        const data_values = custom_period_data.map(item => item.OBS_VALUE);
        const time_period = custom_period_data.map(item => item.TIME_PERIOD);
        if (!(document.getElementById('country1').value === '' || document.getElementById('stat1').value === '')) {
            const custom_period_data1 = data1.slice(-period);
            const data_values1 = custom_period_data1.map(item => item.OBS_VALUE);
            value_chart = new Chart(html_chart, {
            type: 'line',
            data: {
                labels: time_period,
                datasets: [{
                    label: document.getElementById('country').value + "'s " + document.getElementById('stat').value, 
                    data: data_values,
                    borderWidth: 1
                },{
                    label: document.getElementById('country1').value +"'s " + document.getElementById('stat1').value,
                    data: data_values1,
                    borderWidth: 1
                }
            
            ]
            },
            options: {
                scales: {
                    y: { beginAtZero: true}
                }
            }
        });
        } else {
            value_chart = new Chart(html_chart, {
            type: 'line',
            data: {
                labels: time_period,
                datasets: [{
                    label: document.getElementById('country').value + "'s " + document.getElementById('stat').value, 
                    data: data_values,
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
        

        
} else {
    document.getElementById('iserror').textContent = 'Invalid Input';
}
}   