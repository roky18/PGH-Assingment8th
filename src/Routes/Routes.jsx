import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import MainLayouts from "../Layouts/MainLayouts";
import Error from "../Pages/Error";
import InstallApps from "../Pages/InstallApps";
import AppsDetails from "../Pages/AppsDetails";
import AppNotFound from "../Pages/AppNotFound";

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
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/installapps",
        Component: InstallApps,
      },
      {
        path: "/app/:id",
        Component: AppsDetails,
      },
      {
        path: "/app/*",
        Component: AppNotFound,
      },
      {
        path: "*",
        Component: Error,
      },
    ],
  },
]);

export default router;
