export const serverApi: string = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export const Messages = {
    error1: "Something went wrong!",
    error2: "Please login first!",
    error3: "Please fill in all inputs!",
    error4: "Message is empty!",
    error5: "Only jpg, jpeg and png images are allowed!",
};

// Same numbers as createOrder in the backend
export const DELIVERY_FEE = 3000;
export const FREE_DELIVERY_FROM = 50000;
