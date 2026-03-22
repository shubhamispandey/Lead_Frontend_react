import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Spinner } from "~/components/Spinner";
import { isAuthenticated } from "~/utils/authStorage";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "LeadManager" }];
}

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(isAuthenticated() ? "/leads" : "/login", { replace: true });
  }, [navigate]);

  return (
    <div className="flex min-h-dvh items-center justify-center">
      <Spinner label="Redirecting" />
    </div>
  );
}
