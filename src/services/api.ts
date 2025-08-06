import { BACKEND_BASE_URL } from "@/constants";
import { APIResponse } from "@/types";
import { getAuthToken } from "@/utils/cookies";
import axios, { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import {toast} from "sonner"
const api : AxiosInstance = axios.create({
    baseURL:BACKEND_BASE_URL,
    withCredentials:false,
    timeout:30000
})

api.interceptors.request.use(
    (config:InternalAxiosRequestConfig)=>{
        const token = getAuthToken();
        if(token && config.headers)
        {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  (error) => {
    const aError = error as AxiosError<APIResponse<string>>;
    const status = aError.response?.status;
    const msg = aError.response?.data?.message || error.message;

    if (!aError.response) {
      toast.error("Network error. Please check your internet connection.");
      return Promise.reject(aError);
    }

    switch (status) {
      case 400:
      case 422:
        toast.error(msg);
        break;
      case 401:
        toast.error("You’ve been logged out.");
        // Maybe logout user or redirect to login
        break;
      case 403:
        toast("Permission denied", { icon: "🔒" });
        break;
      case 404:
        toast("Not found", { icon: "🔎" });
        break;
      default:
        if (status && status >= 500) {
          toast.error("Server error. Try again later.");
        } else {
        
          toast.error(msg || "Something went wrong");
        }
    }

    return Promise.reject(aError);
  }
);
export default api
// Generic GET request
