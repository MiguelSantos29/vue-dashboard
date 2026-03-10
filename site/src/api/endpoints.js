const BASE_URL = "http://localhost:3001";

export const TodosLists = {
    fatima: `${BASE_URL}/fatima.listings`,
    guimaraes: `${BASE_URL}/guimaraes.listings`,
    bairrada: `${BASE_URL}/bairrada.listings`,
    lisboa: `${BASE_URL}/lisboa.listings`,
    coimbra: `${BASE_URL}/coimbra.listings`,
    geres: `${BASE_URL}/geres.listings`,
    nazare: `${BASE_URL}/nazare.listings`,
    faro: `${BASE_URL}/faro.listings`,
    braga: `${BASE_URL}/braga.listings`,
    porto: `${BASE_URL}/porto.listings`,
    portimao: `${BASE_URL}/portimao.listings`,
};

export const TodosSats = {
    fatima: `${BASE_URL}/cidades.fatima`,
    guimaraes: `${BASE_URL}/cidades.guimaraes`,
    bairrada: `${BASE_URL}/cidades.bairrada`,
    lisboa: `${BASE_URL}/cidades.lisboa`,
    coimbra: `${BASE_URL}/cidades.coimbra`,
    geres: `${BASE_URL}/cidades.geres`,
    nazare: `${BASE_URL}/cidades.nazare`,
    faro: `${BASE_URL}/cidades.faro`,
    braga: `${BASE_URL}/cidades.braga`,
    porto: `${BASE_URL}/cidades.porto`,
    portimao: `${BASE_URL}/cidades.portimao`,
};

export const FetchCidades = `${BASE_URL}/cidades`;

export const getCidadeListEnd = (cidade) => `${BASE_URL}/${cidade}.listings`;

export const getCidadeStatEnd = (cidade) => `${BASE_URL}/cidades.${cidade}`;


export const TodosPerfis = {
    users: `${BASE_URL}/profiles.users`,
};
