import ActionPage from "./form";
import Page from "./table";

const Route = [
  {
    url: "products",
    Element: Page,
    meta: { isAuth: true, role: new Set(["admin"]) },
  },
  {
    url: "products/:id",
    Element: ActionPage,
    meta: { isAuth: true, role: new Set(["admin"]) },
  },
];

export default Route;
