import axios, { AxiosRequestConfig, AxiosError } from "axios";
import SummaryApi, { baseURL } from "../common/SummaryApi";

const Axios = axios.create({
  baseURL: baseURL,
  withCredentials: true,
});

// Sending access token in the header
Axios.interceptors.request.use(
  async (config) => {
    const accessToken = typeof window !== "undefined" ? localStorage.getItem("accesstoken") : null;

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Extend the life span of access token with the help refresh
Axios.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError & { config?: any }) => {
    const originRequest = error.config;

    if (error.response?.status === 401 && originRequest && !originRequest.retry) {
      originRequest.retry = true;

      const refreshToken = typeof window !== "undefined" ? localStorage.getItem("refreshToken") : null;

      if (refreshToken) {
        const newAccessToken = await refreshAccessToken(refreshToken);

        if (newAccessToken && originRequest.headers) {
          originRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return Axios(originRequest);
        }
      }
    }

    return Promise.reject(error);
  }
);

const refreshAccessToken = async (refreshToken: string): Promise<string | undefined> => {
  try {
    const response = await Axios({
      ...SummaryApi.refreshToken,
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    const accessToken = response.data.data.accessToken;
    if (typeof window !== "undefined") {
      localStorage.setItem("accesstoken", accessToken);
    }
    return accessToken;
  } catch (error) {
    console.log(error);
  }
};

export default Axios;
