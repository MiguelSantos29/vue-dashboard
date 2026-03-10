import {getListRandom} from "../../api/funcoes"

export const grafBarrasData = {
    dataByYear: {
        "2023": {
            mes: getListRandom(12,25,750),
            semana: getListRandom(7,25,750),
        },
        "2024": {
            mes: getListRandom(12,25,750),
            semana: getListRandom(7,25,750),
        },
        "2025": {
            mes: getListRandom(12,25,750),
            semana: getListRandom(7,25,750),
        },
    },
    defaultYear: "2024",
    defaultMode: "mes",
};


export const grafLinhas = {
    dataByYear: {
        "2023": {
            mes: getListRandom(12,600,1200),
        },
        "2024": {
            mes: getListRandom(12,450,1000),
        },
        "2025": {
            mes: getListRandom(12,900,1600),
        },
    },
    defaultYear: "2023",
}


export const grafLinhaALvsPri = {
    dataByYear: {
        "2023": {
            pri: getListRandom(12,600,1200),
            al: getListRandom(12,800,1400),
        },
        "2024": {
            pri: getListRandom(12,600,1100),
            al: getListRandom(12,500,1200),
        },
        "2025": {
            pri: getListRandom(12,400,1000),
            al: getListRandom(12,400,1600),
        },
    },
    defaultYear: "2025",
}


export const graficoVS = {
    dataByYear: {
        "2023": {
            pri: getListRandom(12,600,1200),
            al: getListRandom(12,800,1400),
        },
        "2024": {
            pri: getListRandom(12,600,1100),
            al: getListRandom(12,500,1200),
        },
        "2025": {
            pri: getListRandom(12,400,1000),
            al: getListRandom(12,400,1600),
        },
    },
    defaultYear: "2025",
}