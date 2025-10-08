import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import MainLayouts from "../Layouts/MainLayouts";
import Error from "../Pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    errorElement: <Error />,
    hydrateFallbackElement: <h1>LOADING.....!</h1>,
    children: [
      {
        path: "/",
        Component: Home,
        loader: () => fetch("../AppsData.json"),
      },
      {
        path: "/apps",
        Component: Apps,
      },
    ],
  },
  {
    path: "*",
    Component: Error,
  },
]);

export default router;
