import { Navigate } from "react-router-dom";
import { isAuth } from "@/lib/auth";

const ProtectedRoute = ({ children }: any) => {
  if (!isAuth()) {
    return <Navigate to="/auth" />;
  }

  return children;
};

export default ProtectedRoute;