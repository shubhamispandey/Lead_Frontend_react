import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("leads", "routes/leads-layout.tsx", [
    index("routes/leads-index.tsx"),
    route("new", "routes/leads-new.tsx"),
    route(":id/edit", "routes/leads-edit.tsx"),
  ]),
] satisfies RouteConfig;
