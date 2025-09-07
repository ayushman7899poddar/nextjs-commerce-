import toast from "react-hot-toast";
import { AxiosError } from "axios";

const AxiosToastError = (error: AxiosError | any): void => {
  toast.error(error?.response?.data?.message);
};

export default AxiosToastError;
