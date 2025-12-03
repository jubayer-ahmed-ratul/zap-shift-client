import React from "react";
import useAuth from "../hooks/useAuth";
import useRole from "../hooks/useRole";
import Forbidden from "../Components/Forbidden/Forbidden";

const Loader = () => (
  <div className="flex justify-center items-center h-screen">
    <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20"></div>
  </div>
);

const AdminRoute = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const { role = 'user', roleLoading } = useRole();

  // While auth is loading, show loader
  if (authLoading) return <Loader />;

  // If user is not logged in, show Forbidden
  if (!user) return <Forbidden />;

  // If role fetch is still in progress, show loader
  if (roleLoading) return <Loader />;

  // If user is not admin, show Forbidden
  if (role !== "admin") return <Forbidden />;

  // Admin: render children
  return <>{children}</>;
};

export default AdminRoute;
