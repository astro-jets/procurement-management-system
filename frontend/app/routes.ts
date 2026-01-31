import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/signup", "pages/auth/SignupPage.tsx"),
  route("/login", "pages/auth/LoginPage.tsx"),
  route("/me", "pages/me/index.tsx"),
] satisfies RouteConfig;
