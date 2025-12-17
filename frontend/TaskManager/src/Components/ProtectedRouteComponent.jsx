import { useContext, useEffect } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Outlet, useNavigate } from "react-router-dom";
import { FRONTEND_LOGIN } from "../Routes/Route";

export default function ProtectedRouteComponent({ children }) {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading && !user) {
      navigate(FRONTEND_LOGIN);
    }
  }, [loading, user, navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return <Outlet />;
}
