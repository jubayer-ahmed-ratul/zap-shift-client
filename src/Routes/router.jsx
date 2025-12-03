import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import AuthLayout from "../Layouts/AuthLayout";
import DashboardLayout from "../Layouts/DashboardLayout";

// Pages
import Home from "../Pages/Home/Home/Home";
import Coverage from "../Pages/Coverage/Coverage";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import Rider from "../Pages/Rider/Rider";
import SendParcel from "../Pages/SendParcel/SendParcel";

// Dashboard Pages
import MyParcels from "../Pages/Dashboard/MyParcels/MyParcels";
import Payment from "../Pages/Dashboard/MyParcels/Payment/Payment";
import PaymentSuccess from "../Pages/Dashboard/MyParcels/Payment/PaymentSuccess";
import PaymentCanceled from "../Pages/Dashboard/MyParcels/Payment/PaymentCanceled";
import PaymentHistory from "../Pages/Dashboard/MyParcels/Payment/PaymentHistory";
import ApproveRiders from "../Pages/Dashboard/ApproveRiders/ApproveRiders";
import UsersManagement from "../Pages/Dashboard/UsersManagement/UsersManagement";

// Routes
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";
import Forbidden from "../Components/Forbidden/Forbidden";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "rider",
        element: (
          <PrivateRoute>
            <Rider />
          </PrivateRoute>
        ),
      },
      {
        path: "sendParcel",
        element: (
          <PrivateRoute>
            <SendParcel />
          </PrivateRoute>
        ),
        loader: () => fetch("/serviceCenters.json").then(res => res.json()),
      },
      {
        path: "coverage",
        element: <Coverage />,
        loader: () => fetch("/serviceCenters.json").then(res => res.json()),
      },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
    path: "dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { path: "my-parcels", element: <MyParcels /> },
      { path: "payment/:parcelId", element: <Payment /> },
      { path: "payment-success", element: <PaymentSuccess /> },
      { path: "payment-canceled", element: <PaymentCanceled /> },
      { path: "approve-riders", element: 
      
        <AdminRoute>
      <ApproveRiders /> 
          </AdminRoute>
    },
      
      // Admin-protected routes
      {
        path: "users-management",
        element: (
          <AdminRoute>
            <UsersManagement />
          </AdminRoute>
        ),
      },
      {
        path:"forbidden",
        element:<Forbidden></Forbidden>

      },

      // Payment History (can also be admin-only if needed)
      { path: "payment-history", element: <PaymentHistory /> },
    ],
  },
]);
