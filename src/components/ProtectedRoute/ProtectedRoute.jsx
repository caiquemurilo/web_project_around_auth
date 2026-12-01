import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import CurrentUserContext from "../../contexts/CurrentUserContext";

const ProtectedRoute = ({ children, anonymousOnly = false }) => {
  const { isLoggedIn } = useContext(CurrentUserContext);
  const location = useLocation();

  if (anonymousOnly && isLoggedIn) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (!anonymousOnly && !isLoggedIn) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
