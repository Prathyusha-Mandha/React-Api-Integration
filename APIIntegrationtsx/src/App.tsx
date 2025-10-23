import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Login from "./Pages/Login";
import ProtectedRoute from "./auth/ProtectedRoute";
import Navbar from "./Pages/Navbar";
import DoctorPage from "./Pages/DoctorPage";
import CreateDoctor from "./Pages/CreateDoctor";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <Navbar />,
        children: [
          { path: "doctors", element: <DoctorPage /> },
          { path: "", element: <DoctorPage /> },
        ],
      },
    ],
  },
  
  {
    element: <ProtectedRoute roles={["Admin"]} />,
    children: [
      {
        element: <Navbar />,
        children: [
          { path: "create-doctor", element: <CreateDoctor /> },
          { path: "update-doctor", element: <CreateDoctor /> },
        ],
      },
    ],
  },

  
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;