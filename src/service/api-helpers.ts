import qs from "qs";
import { toast } from "sonner";

import { useAuthStore } from "@/store/auth-store";

import { apiRoutes } from "./api-routes";
import api from "./fetchInstance";
import apiFile from "./fetchInstance-upload";

interface ErrorResponse {
  data: {
    response?: {
      message?: string | string[];
      error?: string;
      statusCode?: number;
    };
    status?: number;
    message?: string | string[];
    error?: string | string[];
  };
  status: number;
}
interface iError {
  response?: ErrorResponse;
  message: string;
}

export const getAllData = async <T, Q>(url: string, query?: Q): Promise<T> => {
  try {
    const params = query
      ? `?${qs.stringify(query, { arrayFormat: "repeat" })}`
      : "";
    const res = await api.get(`${url}${params}`);
    return res.data;
  } catch (error) {
    handleError(error as iError);
    throw error;
  }
};

export const getByIdData = async <T, Q>(
  url: string,
  id: string,
  query?: Q
): Promise<T> => {
  try {
    const params = query
      ? `?${qs.stringify(query, { arrayFormat: "repeat" })}`
      : "";

    const res = await api.get(`${url}/${id}${params}`);
    return res?.data?.data || res.data;
  } catch (error) {
    handleError(error as iError);
    throw error;
  }
};

export const AddData = async <D extends object>(url: string, data: D) => {
  try {
    const res = await api.post(url, data);
    return res?.data;
  } catch (error) {
    handleError(error as iError);
    throw error;
  }
};

export const UpdateData = async <D extends object>(
  url: string,
  id: string,
  data: D
) => {
  try {
    const res = await api.patch(`${url}/${id}`, data);
    return res?.data;
  } catch (error) {
    handleError(error as iError);
    throw error;
  }
};

export const DeleteData = async (url: string, id: string, query?: object) => {
  const params = query
    ? `?${qs.stringify(query, { arrayFormat: "repeat" })}`
    : "";
  try {
    const res = await api.delete(`${url}/${id}${params}`);
    return res.data;
  } catch (error) {
    handleError(error as iError);
    throw error;
  }
};

export const UploadFile = async (data: FormData, folder: string) => {
  try {
    const res = await apiFile.post(
      `${apiRoutes?.files}?folder=${folder}`,
      data
    );
    return res.data;
  } catch (error) {
    handleError(error as iError);
    throw error;
  }
};
const handleError = (error: iError) => {
  const removeToken = useAuthStore.getState().removeToken;

  if (error?.response?.status == 401) {
    removeToken();
  }

  const responseData = error?.response?.data;
  const responseMessage =
    responseData?.response?.message ||
    responseData?.message ||
    responseData?.error;

  if (Array.isArray(responseMessage)) {
    toast.error(responseMessage.join(", "));
  } else if (typeof responseMessage === "string") {
    toast.error(responseMessage);
  } else {
    toast.error(error?.message);
  }
};
