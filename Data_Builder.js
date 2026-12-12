const fs = require('fs');

const countries = ["Aruba","Afghanistan","Angola","Albania","Andorra","UnitedArabEmirates","Argentina","Armenia","AmericanSamoa","AntiguaAndBarbuda","Australia","Austria","Azerbaijan","Burundi","Belgium","Benin","BurkinaFaso","Bangladesh","Bulgaria","Bahrain","Bahamas","BosniaAndHerzegovina","Belarus","Belize","Bermuda","Bolivia","Brazil","Barbados","Brunei","Bhutan","Botswana","CentralAfricanRepublic","Canada","Switzerland","Chile","China","CoteDivoire","Cameroon","DemocraticRepublicOfTheCongo","RepublicOfTheCongo","Colombia","Comoros","CaboVerde","CostaRica","Cuba","Curacao","CaymanIslands","Cyprus","Czechia","Germany","Djibouti","Dominica","Denmark","DominicanRepublic","Algeria","Ecuador","Egypt","Eritrea","Spain","Estonia","Ethiopia","Finland","Fiji","France","FaroeIslands","Micronesia","Gabon","UnitedKingdom","Georgia","Ghana","Gibraltar","Guinea","Gambia","GuineaBissau","EquatorialGuinea","Greece","Grenada","Greenland","Guatemala","Guam","Guyana","HongKong","Honduras","Croatia","Haiti","Hungary","Indonesia","IsleOfMan","India","Ireland","Iran","Iraq","Iceland","Israel","Italy","Jamaica","Jordan","Japan","Kazakhstan","Kenya","Kyrgyzstan","Cambodia","Kiribati","SaintKittsAndNevis","SouthKorea","Kuwait","Laos","Lebanon","Liberia","Libya","SaintLucia","Liechtenstein","SriLanka","Lesotho","Lithuania","Luxembourg","Latvia","Macao","FrenchSaintMartin","Morocco","Monaco","Moldova","Madagascar","Maldives","Mexico","MarshallIslands","NorthMacedonia","Mali","Malta","Myanmar","Montenegro","Mongolia","NorthernMarianaIslands","Mozambique","Mauritania","Mauritius","Malawi","Malaysia","Namibia","NewCaledonia","Niger","Nigeria","Nicaragua","Netherlands","Norway","Nepal","Nauru","NewZealand","Oman","Pakistan","Panama","Peru","Philippines","Palau","PapuaNewGuinea","Poland","PuertoRico","NorthKorea","Portugal","Paraguay","Palestine","FrenchPolynesia","Qatar","Romania","Russia","Rwanda","SaudiArabia","Sudan","Senegal","Singapore","SolomonIslands","SierraLeone","ElSalvador","SanMarino","Somalia","Serbia","SouthSudan","SaoTomeAndPrincipe","Suriname","Slovakia","Slovenia","Sweden","Eswatini","DutchSaintMartin","Seychelles","Syria","TurksAndCaicosIslands","Chad","Togo","Thailand","Tajikistan","Turkmenistan","TimorLeste","Tonga","TrinidadAndTobago","Tunisia","Turkiye","Tuvalu","Taiwan","Tanzania","Uganda","Ukraine","Uruguay","UnitedStates","Uzbekistan","SaintVincentAndTheGrenadines","Venezuela","BritishVirginIslands","USVirginIslands","Vietnam","Vanuatu","Samoa","Yemen","SouthAfrica","Zambia","Zimbabwe","Kosovo","ChannelIslands","SanMarino"];
const years = Array.from({length: 66}, (_, i) => String(1960 + i));

const set = {};
for (const country in countries) {
    set[country] = {};
    for (const year in years) {
        set[country][year] = null;
    }
}
for (const country of countries) {
const filters = new URLSearchParams({
    DATABASE_ID: 'WB_WDI',
    INDICATOR: 'WB_WDI_SP_POP_TOTL',
    REF_AREA: country
})
const response = await fetch(`https://data360api.worldbank.org/data360/data?${filters}`);
const { value } = await response.json();
}
