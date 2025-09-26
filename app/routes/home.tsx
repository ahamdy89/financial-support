import type { Route } from "./+types/home";
import { Welcome } from "../pages/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Xdigit.ai" },
  ];
}

export default function Home() {
  return <Welcome />;
}
