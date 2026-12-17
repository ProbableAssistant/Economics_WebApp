function back() {
    window.location.href = 'Home.html';
}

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
    RealInterestRate: 'WB_WDI_FR_INR_RINR',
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
    const returner = new URLSearchParams({
        DATABASE_ID: 'WB_WDI',
        INDICATOR: indicators[indicator],
        REF_AREA: countries[country],
        
    })
    return returner
}
async function test() {  
        const input = document.getElementById('filer')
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
        let indicator_file = uploaddata.find(f => f.name === 'Population' + '.json');
        let country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('Population').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('Population').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('Population').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'PopulationGrowthRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('PopulationGrowthRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('PopulationGrowthRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('PopulationGrowthRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'PopulationDensity' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('PopulationDensity').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('PopulationDensity').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('PopulationDensity').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'LifeExpectancy' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('LifeExpectancy').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('LifeExpectancy').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('LifeExpectancy').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'Inflation' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('Inflation').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('Inflation').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('Inflation').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'GDPRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('GDPRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('GDPRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('GDPRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'GDP' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('GDP').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('GDP').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('GDP').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'GDPPerCapita' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('GDPPerCapita').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('GDPPerCapita').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('GDPPerCapita').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'Electricity' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('Electricity').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('Electricity').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('Electricity').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'EmissionsPerCapita' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('EmissionsPerCapita').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('EmissionsPerCapita').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('EmissionsPerCapita').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'Internet' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('Internet').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('Internet').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('Internet').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'DebtPercent' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('DebtPercent').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('DebtPercent').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('DebtPercent').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'Unemployment' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('Unemployment').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('Unemployment').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('Unemployment').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'LiteracyRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('LiteracyRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('LiteracyRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('LiteracyRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'InfantMortalityRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('InfantMortalityRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('InfantMortalityRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('InfantMortalityRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'UrbanPopulationPercent' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('UrbanPopulationPercent').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('UrbanPopulationPercent').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('UrbanPopulationPercent').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'LabourForceParticipationRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('LabourForceParticipationRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('LabourForceParticipationRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('LabourForceParticipationRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'EnergyUsePerCapita' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('EnergyUsePerCapita').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('EnergyUsePerCapita').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('EnergyUsePerCapita').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'FertilityRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('FertilityRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('FertilityRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('FertilityRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'TotalReserves' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('TotalReserves').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('TotalReserves').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('TotalReserves').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'Exports' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('Exports').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('Exports').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('Exports').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'ExportsToGDP' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('ExportsToGDP').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('ExportsToGDP').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('ExportsToGDP').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'Imports' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('Imports').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('Imports').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('Imports').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'ImportsToGDP' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('ImportsToGDP').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('ImportsToGDP').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('ImportsToGDP').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'GNI' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('GNI').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('GNI').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('GNI').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'GNIPerCapita' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('GNIPerCapita').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('GNIPerCapita').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('GNIPerCapita').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'SavingsPercent' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('SavingsPercent').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('SavingsPercent').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('SavingsPercent').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'RealInterestRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('RealInterestRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('RealInterestRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('RealInterestRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'SanitationRate' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('SanitationRate').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('SanitationRate').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('SanitationRate').textContent = 'Unavailable'
        }
        indicator_file = uploaddata.find(f => f.name === 'GINI' + '.json');
        country_file = indicator_file.data[document.getElementById('individualcountry').value];
        if (Object.values(country_file).at(-1) !== null) {
            document.getElementById('GINI').textContent = Object.values(country_file).at(-1);
        } else if (Object.values(country_file).at(-2) !== null) {
            document.getElementById('GINI').textContent = Object.values(country_file).at(-2);
        } else {
            document.getElementById('GINI').textContent = 'Unavailable'
        }


}       