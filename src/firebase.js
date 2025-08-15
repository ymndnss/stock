import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyADCQBvQS9JP_o3E9zRUoK1-3Ov3jXExo4",
  authDomain: "stock-tienda-dfd10.firebaseapp.com",
  projectId: "stock-tienda-dfd10",
  storageBucket: "stock-tienda-dfd10.appspot.com",
  messagingSenderId: "361979082910",
  appId: "1:361979082910:web:935d6f77247bb8c9bd238f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
