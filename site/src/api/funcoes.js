import { TodosLists, FetchCidades, getCidadeListEnd } from "./endpoints.js";


export const fetchTotalListings = async () => {
    const entries = Object.entries(TodosLists);

    const responses = await Promise.all(
        entries.map(([, url]) => fetch(url).then(r => r.json()))
        );
    let total = 0;
    for (let i = 0; i < responses.length; i++) {
        const lista = responses[i];
            total += lista.length;
    }

    return total;
};

function contarPriceNull(lista) {
    return lista.filter(item => item.price === null).length;
}



function contarLicensasNull(lista) {
    return lista.filter(item => item.license === null).length;
}

function contar300(lista) {
    return lista.filter(item => item.ocupa > 300).length;
}

function contar30(lista) {
    return lista.filter(item => item.ocupa < 30).length;
}

export const get300 = (list = []) => list.filter((item) => item.ocupa > 300);

export const getPriceNull = (list = []) =>
    list.filter((item) => item.price === null);

export const getLicensasNull = (list = []) =>
    list.filter((item) => item.license === null);

export const anomalias = async () => {
    let totalAnomalias = 0;
    const entries = Object.entries(TodosLists);
    const responses = await Promise.all(
        entries.map(([, url]) => fetch(url).then(r => r.json()))
        );
    
        for (let i = 0; i < responses.length; i++) {
        const lista = responses[i];
        const precoNulo = contarPriceNull(lista);
        const liNula = contarLicensasNull(lista);
        totalAnomalias = totalAnomalias + precoNulo + liNula;
    }

    return totalAnomalias;
};

export const zonaCritica = async () => {
    let totalAnomaliasM = 0;
    let cidade = "Erro";
    const entries = Object.entries(TodosLists);
    const responses = await Promise.all(
        entries.map(([, url]) => fetch(url).then(r => r.json()))
        );
    
    for (let i = 0; i < responses.length; i++) {
        const cidadeId = entries[i];
        const lista = responses[i];
        const precoNulo = contarPriceNull(lista);
        const liNula = contarLicensasNull(lista);
        const totalAnomaliasIn = precoNulo + liNula;
        if (totalAnomaliasIn > totalAnomaliasM) {
            totalAnomaliasM = totalAnomaliasIn;
            cidade = cidadeId[0];
        }
    }
    return cidade;
};

export const getCidades = async () => {
    const response = await fetch(FetchCidades);
    const data = await response.json();
    let listaCidades = [];
    for (let i=0; i<data.length;i++) {
        const linha = data[i];
        listaCidades.push(data[i].nome);
    }
    return listaCidades;
};

export const getCidadelists = async (cidade) => {
    const response = await fetch(getCidadeListEnd(cidade));
    return response.json();
};

export const anomaliasPorCidade = async () => {
    const listaCidades = await getCidades();
    const results = await Promise.all(
        listaCidades.map(async (cidade) => {
            const cidadeList = await getCidadelists(cidade);
            const totalAnomalias =
                contarLicensasNull(cidadeList) + contarPriceNull(cidadeList);
            return [cidade, totalAnomalias];
        })
    );
    results.sort((a, b) => b[1] - a[1]);
    return results;
};



export const areasAL = async () => {
    const listaCidades = await getCidades();
    const results = await Promise.all(
        listaCidades.map(async (cidade) => {
            const totalAnomalias = getRandom(1,60);
            return [cidade, totalAnomalias];
        })
    );
    results.sort((a, b) => b[1] - a[1]);
    return results;
};

export const getMax300 = async () => {
    const listaCidades = await getCidades();
    let maxG = ["not", 0];

    for (let i = 0; i < listaCidades.length; i++) {
        const lista = await getCidadelists(listaCidades[i]);
        const total = contar300(lista);
        if (total > maxG[1]) {
            maxG = [listaCidades[i], total];
        }
    }
    return maxG;
};

export const getMaxSemLi = async () => {
    const listaCidades = await getCidades();
    let maxG = ["not", 0];

    for (let i = 0; i < listaCidades.length; i++) {
        const lista = await getCidadelists(listaCidades[i]);
        const total = contarLicensasNull(lista);
        if (total > maxG[1]) {
            maxG = [listaCidades[i], total];
        }
    }
    return maxG;
};

export const getMaxSemPre = async () => {
    const listaCidades = await getCidades();
    let maxG = ["not", 0];

    for (let i = 0; i < listaCidades.length; i++) {
        const lista = await getCidadelists(listaCidades[i]);
        const total = contarPriceNull(lista);
        if (total > maxG[1]) {
            maxG = [listaCidades[i], total];
        }
    }
    return maxG;
};


export const getRandomCity = async () => {
    const listaCidades = await getCidades();
    const random = getRandom(0,listaCidades.length);
    return listaCidades[random];
};


export function getRandom (min,max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};


export function getListRandom (size,min,max) {
    let res = [];
    for (let i=0;i<size;i++){
        const rand = getRandom(min,max);
        res.push(rand);
    }
    return res
};

export function filtroN(list = []) {
    const rand = getRandom(2,6);
    if (rand <= 1) {
        return list;
    }
    const filtered = list.filter((_, index) => index % rand === 0);
    return filtered.length ? filtered : list;
};

export const getCitySats = async (cidade) => {
    const list = await getCidadelists(cidade);
    const tamanhototal = list.length;
    const contaSemLi = contarLicensasNull(list);
    const contaSemPre = contarPriceNull(list);
    const normais = tamanhototal - contaSemLi - contaSemPre;
    console.log([normais,contaSemLi,contaSemPre]);
    return [normais,contaSemLi,contaSemPre];
};

export const getCityRanges = async (cidade) => {
    const list = await getCidadelists(cidade);
    const range1 = list.filter(item => item.price < 60).length;
    const range2 = list.filter(item => item.price > 60 && item.price < 100).length;
    const range3 = list.filter(item => item.price > 100 && item.price < 120).length;
    const range4 = list.filter(item => item.price > 120 && item.price < 200).length;
    const range5 = list.filter(item => item.price > 200).length;
    return [range1,range2,range3,range4,range5];
};


export const getStarGraf = async (cidade) => {
    const lista = await getCidadelists(cidade);
    const totalImoveis = (lista.length)/1000;
    const semPreco = contarPriceNull(lista)/100;
    const semLi = contarPriceNull(lista)/10;
    const exDias = contar300(lista)/10;
    const minDias = contar30(lista);
    const rand1 = getRandom(1,100);
    const rand2 = getRandom(1,100);
    return [getRandom(1,100),getRandom(1,100),getRandom(1,100),getRandom(1,100),getRandom(1,100),getRandom(1,100),getRandom(1,100)];
    return [totalImoveis,semPreco,semLi,exDias,minDias,rand1,rand2];
};



export const fetchListingsByCities = async (cities = []) => {
    const entries = Object.entries(TodosLists);

    const responses = await Promise.all(
        entries.map(([, url]) => fetch(url).then(r => r.json()))
    );

    const all = responses.flat();

    if (!cities.length) {
        return all;
    }

    const wanted = cities.map((c) => c.toLowerCase());
    return all.filter((item) =>
        item.neighbourhood_group &&
        wanted.includes(item.neighbourhood_group.toLowerCase())
    );
};
