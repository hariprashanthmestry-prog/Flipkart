import { createBrowserRouter } from "react-router-dom";
import Home from "./Pages/Home.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
 
]);

export default router;
