import { createBrowserRouter } from "react-router";
import App from "../App";
import Loader from "../pages/Loader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/loader",
    element: <Loader />,
  },
]);

export default router;
