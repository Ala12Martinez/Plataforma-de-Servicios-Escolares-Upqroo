// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { lazy } from "react";
import { Navigate } from "react-router-dom";
import Loadable from "../layouts/full/shared/loadable/Loadable";
import PrivateComponent from "./PrivateComponent";

/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import("../layouts/full/FullLayout")));
const BlankLayout = Loadable(
  lazy(() => import("../layouts/blank/BlankLayout"))
);

/* ****Pages***** */
const ModernDash = Loadable(lazy(() => import("../views/dashboard/Dashboard")));
const Students = Loadable(
  lazy(() => import("../views/apps/user-profile/Students"))
);

const Excel = Loadable(lazy(() => import("../views/apps/user-profile/Excel")));
const Report = Loadable(
  lazy(() => import("../views/apps/user-profile/Report"))
);
const Users = Loadable(lazy(() => import("../views/apps/user-profile/Users")));
const Profile = Loadable(
  lazy(() => import("../views/apps/user-profile/Gallery"))
);

// authentication
const Login = Loadable(
  lazy(() => import("../views/authentication/auth1/Login"))
);

const Error = Loadable(lazy(() => import("../views/authentication/Error")));

const Router = [
  {
    path: "/",
    element: <FullLayout />,
    children: [
      { path: "/", element: <Navigate to="/login" /> },
      {
        path: "/dashboard",
        exact: true,
        element: <ModernDash />,
      },
      {
        path: "/dashboard/students",
        element: (
          <PrivateComponent>
            <Students />
          </PrivateComponent>
        ),
      },
      {
        path: "/dashboard/profile/:studentId",
        element: (
          <PrivateComponent>
            <Profile />
          </PrivateComponent>
        ),
      },
      {
        path: "/dashboard/excel",
        element: (
          <PrivateComponent>
            <Excel />
          </PrivateComponent>
        ),
      },
      {
        path: "/dashboard/users",
        element: (
          <PrivateComponent>
            <Users />{" "}
          </PrivateComponent>
        ),
      },
      {
        path: "/dashboard/report",
        element: (
          <PrivateComponent>
            <Report />{" "}
          </PrivateComponent>
        ),
      },
      { path: "*", element: <Navigate to="/auth/404" /> },
    ],
  },
  {
    path: "/",
    element: <BlankLayout />,
    children: [
      { path: "/auth/404", element: <Error /> },
      { path: "/auth/login", element: <Login /> },
      { path: "*", element: <Navigate to="/auth/404" /> },
    ],
  },
];

export default Router;
