import Dashboard from ".";

const Route = [
  {
    url: "/dashboard",
    Element: Dashboard,
    meta: { isAuth: true, role: new Set(["admin","manager"]) },
  },
];

export default Route;
