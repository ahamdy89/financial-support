import FinancialForm from "~/pages/financial-form";
import type { Route } from "./+types/home";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Financial Application" },
  ];
}

const FinancialFormRoute = () => {
  return (
    <FinancialForm />
  );
};

export default FinancialFormRoute;
