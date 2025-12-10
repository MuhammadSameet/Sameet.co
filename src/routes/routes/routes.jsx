import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import ProtectiveRoutes from "../protectiveRoutes/protect-routes";
import PublicRoutes from "../publicRoutes/public-routes";

const RoutesComponent = () => {
  const [auth, setAuth] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const loggedInUser = localStorage.getItem("userLoggedIn");
    let user = null;

    try {
      user = loggedInUser ? JSON.parse(loggedInUser) : null;
    } catch {
      localStorage.removeItem("userLoggedIn");
      user = null;
    }

    setAuth(user ? true : false);

    if (!user && pathname !== "/login" && pathname !== "/signup") {
      navigate("/login");
    }

    if (user && (pathname === "/login" || pathname === "/signup")) {
      navigate("/");
    }

  }, [pathname, navigate]);

  return auth ? <ProtectiveRoutes /> : <PublicRoutes />;
};

export default RoutesComponent;
