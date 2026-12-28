import { createBrowserRouter } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import Fashion from "./Pages/Fashion.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/fashion",
    element: <Fashion />,
  },
]);

export default router;
