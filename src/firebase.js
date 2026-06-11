import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey:import.meta.env.API_KEY,
  authDomain:import.meta.env.AUTH_DOMAIN,
  projectId:import.meta.env.PROJECT_ID,
  storageBucket:import.meta.env.STROAGE_BUCKET,
  messagingSenderId:import.meta.env.MESSAGING_SENDERID,
  appId:import.meta.env.APP_ID,
  measurementId:import.meta.env.MEASUREMENT_ID
};

export const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
