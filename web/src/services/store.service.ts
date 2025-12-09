import axios from "axios";

const API_BASE_URL = 'http://localhost:3000/api/v1/bob-corns'
export const getInfoCustomer = async (id: number) =>{
    const response = await axios.get(API_BASE_URL+`/store/getInfoClient/${id}`);

    return response
}

export const buyCorn = async (id: number) =>{
    const response = await axios.post(API_BASE_URL+`/store/buyCorn`, {clientId: id});

    return response
}