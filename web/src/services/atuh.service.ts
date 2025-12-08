import axios from "axios";

const API_BASE_URL = 'http://localhost:3000/api/v1/bob-corns'
export const Auth = async (data : {username:string, password: string}) =>{
    const response = await axios.post(API_BASE_URL+'/auth/login', data);

    return response
}