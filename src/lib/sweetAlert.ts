import axios from "axios";
import Swal from "sweetalert2";
import { Messages } from "./config";

export const sweetErrorHandling = (err: unknown) => {
    // Show the backend's message when there is one
    const message = axios.isAxiosError(err) ? err.response?.data?.message : undefined;

    return Swal.fire({
        icon: "error",
        text: message ?? Messages.error1,
        showConfirmButton: false,
        timer: 3000,
    });
};

export const sweetTopSuccessAlert = (message: string) =>
    Swal.fire({
        toast: true, // a toast doesn't hide the page from screen readers
        position: "top-end",
        icon: "success",
        title: message,
        showConfirmButton: false,
        timer: 1200,
    });
