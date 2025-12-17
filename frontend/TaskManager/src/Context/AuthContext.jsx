import { createContext, useEffect, useState } from "react";
import AxiosClient from "../Api/AxiosClient";
import { BACKEND_USER, BACKEND_XSRF } from "../Routes/Route";

export const AuthContext = createContext();
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        await AxiosClient.get(BACKEND_XSRF);
        const response = await AxiosClient.get(BACKEND_USER);
        const data=response.data;
        if (data.status) {
          setUser(data.user)
        }else{
          setUser(null)
        }
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, setLoading, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
