async function individual_country() {

}
function filter(indicator,country) {
    const indicators = {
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
    CorruptionRate: 'WB_WDI_CC_EST',
    FertilityRate: 'WB_WDI_SP_DYN_TFRT_IN',
    TotalReserves: 'WB_WDI_FI_RES_TOTL_CD',
    Exports: 'WB_WDI_NE_EXP_GNFS_CD',
    Imports: 'WB_WDI_NE_IMP_GNFS_CD',
    GNI: 'WB_WDI_NY_GNP_MKTP_CD',
    GNIPerCapita: 'WB_WDI_NY_GNP_PCAP_CD',
    SavingsPercent: 'WB_WDI_NY_GNS_ICTR_ZS',
    InterestRate: 'WB_WDI_FR_INR_RINR',
    SanitationRate: 'WB_WDI_SH_STA_BASS_ZS',
    PopulationDensity: 'WB_WDI_EN_POP_DNST',
    }
    const countries = {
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
        DRC:'COD',
        RC:'COG',
        Columbia:'COL',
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
        Kenya:'JEN',
        Kyrgyzstan:'KGZ',
        Cambodia:'KHM',
        Kiribati:'KIR',
        SaintKittsAndNevis:'KNA',
        SouthKorea:'KOR',
        Kuwait:'KWT',
        Loas:'LAO',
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
        Senegal:'Sen',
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
        SanMarino:'SMR'
    }
    const returner = new URLSearchParams({
        DATABASE_ID: 'WB_WDI',
        INDICATOR: indicators[indicator],
        REF_AREA: countries[country],
        
    })
    return returner
}
async function test() {      
        let filters = filter('Population', document.getElementById('individualcountry').value);
        let url = `https://data360api.worldbank.org/data360/data?${filters}`;
        let response = await fetch(url);
        let { value } = await response.json();
        let data = value
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('Population').textContent = data[0].OBS_VALUE;

        filters = filter('PopulationGrowthRate', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value10 } = await response.json();
        let data10 = value10
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('PopulationGrowthRate').textContent = data10[0].OBS_VALUE
        if (!document.getElementById('PopulationGrowthRate')) {
            document.getElementById('PopulationGrowthRate').textContent = 'Unavailable'
        }
        filters = filter('LifeExpectancy', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value1 } = await response.json();
        let data1 = value1
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('LifeExpectancy').textContent = data1[0].OBS_VALUE
        if (!document.getElementById('LifeExpectancy')) {
            document.getElementById('LifeExpectancy').textContent = 'Unavailable'
        }
        filters = filter('Inflation', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value2 } = await response.json();
        let data2 = value2
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('Inflation').textContent = data2[0].OBS_VALUE
        if (!document.getElementById('Inflation')) {
            document.getElementById('Inflation').textContent = 'Unavailable'
        }
        filters = filter('GDPRate', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value3 } = await response.json();
        let data3 = value3
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('GDPRate').textContent = data3[0].OBS_VALUE
        if (!document.getElementById('GDPRate')) {
            document.getElementById('GDPRate').textContent = 'Unavailable'
        }
        filters = filter('GDP', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value4 } = await response.json();
        let data4 = value4
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('GDP').textContent = data4[0].OBS_VALUE
        if (!document.getElementById('GDP')) {
            document.getElementById('GDP').textContent = 'Unavailable'
        }
        filters = filter('GDPPerCapita', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value11 } = await response.json();
        let data11 = value11
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('GDPPerCapita').textContent = data11[0].OBS_VALUE
        if (!document.getElementById('GDPPerCapita')) {
            document.getElementById('GDPPerCapita').textContent = 'Unavailable'
        }
        filters = filter('Electricity', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value5 } = await response.json();
        let data5 = value5
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('Electricity').textContent = data5[0].OBS_VALUE
        if (!document.getElementById('Electricity')) {
            document.getElementById('Electricity').textContent = 'Unavailable'
        }
        filters = filter('EmissionsPerCapita', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value6 } = await response.json();
        let data6 = value6
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('EmissionsPerCapita').textContent = data6[0].OBS_VALUE
        if (!document.getElementById('EmmissionsPerCapita')) {
            document.getElementById('EmissionsPerCapita').textContent = 'Unavailable'
        }
        filters = filter('Internet', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value7 } = await response.json();
        let data7 = value7
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('Internet').textContent = data7[0].OBS_VALUE
        if (!document.getElementById('Internet')) {
            document.getElementById('Internet').textContent = 'Unavailable'
        }
        filters = filter('DebtPercent', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value8 } = await response.json();
        let data8 = value8
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('DebtPercent').textContent = data8[0].OBS_VALUE
        if (!document.getElementById('DebtPercent')) {
            document.getElementById('DebtPercent').textContent = 'Unavailable'
        }
        filters = filter('Unemployment', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value9 } = await response.json();
        let data9 = value9
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('Unemployment').textContent = data9[0].OBS_VALUE
        if (!document.getElementById('Unemployment')) {
            document.getElementById('Unemployment').textContent = 'Unavailable'
        }
        filters = filter('LiteracyRate', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value12 } = await response.json();
        let data12 = value12
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('LiteracyRate').textContent = data12[0].OBS_VALUE
        if (!document.getElementById('LiteracyRate')) {
            document.getElementById('LiteracyRate').textContent = 'Unavailable'
        }

        filters = filter('InfantMortalityRate', document.getElementById('individualcountry').value);
        url = `https://data360api.worldbank.org/data360/data?${filters}`
        response = await fetch(url);
        let { value: value13 } = await response.json();
        let data13 = value13
        .sort((a, b) => Number(a.TIME_PERIOD) - Number(b.TIME_PERIOD))
        .slice(-1);
        document.getElementById('InfantMortalityRate').textContent = data13[0].OBS_VALUE
        if (!document.getElementById('InfantMortalityRate')) {
            document.getElementById('InfantMortalityRate').textContent = 'Unavailable'
        }

        






















}       