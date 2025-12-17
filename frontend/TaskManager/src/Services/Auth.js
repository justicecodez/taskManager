import AxiosClient from "../Api/AxiosClient";
import { BACKEND_LOGIN, BACKEND_REGISTER } from "../Routes/Route";

export const loginService=async(data)=>{
    const response=await AxiosClient.post(BACKEND_LOGIN, data)
    return response.data;
}

export const registerService=async(data)=>{
    const response=await AxiosClient.post(BACKEND_REGISTER, data)
    return response.data;
}