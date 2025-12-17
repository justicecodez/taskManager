import AxiosClient from "../Api/AxiosClient";
import { BACKEND_TASK } from "../Routes/Route";

export const getAllTaskService=async()=>{
    const response=await AxiosClient.get(BACKEND_TASK);
    const data=response.data;
    return data;
}

export const getTaskByIdService=async(id)=>{
    const response=await AxiosClient.get(BACKEND_TASK+`/${id}`);
    const data=response.data;
    return data;
}

export const deleteTask=async(id)=>{
    const response=await AxiosClient.delete(BACKEND_TASK+`/${id}`);
    const data=response.data;
    return data;
}

export const updateTask=async(id, value)=>{
    const response=await AxiosClient.put(BACKEND_TASK+`/${id}`, value);
    const data=response.data;
    return data;
}

export const createTask=async(value)=>{
    const response=await AxiosClient.post(BACKEND_TASK, value);
    const data=response.data;
    return data;
}