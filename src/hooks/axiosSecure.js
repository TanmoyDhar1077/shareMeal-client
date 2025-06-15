import axios from "axios";
import { auth } from "../firebase/firebase.config"; 
import { onAuthStateChanged } from "firebase/auth";

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

function waitForUser() {
  return new Promise((resolve) => {
    if (auth.currentUser) return resolve(auth.currentUser);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
}


axiosSecure.interceptors.request.use(async (config) => {
  const currentUser = await waitForUser(); 
  const token = await currentUser?.getIdToken(true);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosSecure;
