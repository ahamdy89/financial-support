import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("get-started", "routes/financial-form.tsx"),
] satisfies RouteConfig;
