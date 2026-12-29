import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { env } from "../../../config/env";
import {
  checkBackendHealth,
} from "../../../services/healthService";

type ConnectionStatus =
  | "checking"
  | "connected"
  | "disconnected";

export default function HomePage() {
  const [status, setStatus] =
    useState<ConnectionStatus>("checking");

  useEffect(() => {
    let active = true;

    checkBackendHealth()
      .then((response) => {
        if (active) {
          setStatus(
            response.status === "UP"
              ? "connected"
              : "disconnected"
          );
        }
      })
      .catch(() => {
        if (active) {
          setStatus("disconnected");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main
      className="min-h-dvh flex items-center
      justify-center bg-app-background p-4 sm:p-8"
    >
      <section
        className="w-full max-w-lg rounded-2xl
        bg-white p-6 sm:p-10 shadow-sm
        border border-slate-200 text-center"
      >
        <Wallet
          size={48}
          className="mx-auto text-primary"
        />

        <h1
          className="mt-4 text-3xl
          sm:text-4xl font-bold"
        >
          {env.appName}
        </h1>

        <p className="mt-3 text-slate-500">
          Shared expenses made simple.
        </p>

        <div
          className="mt-8 rounded-xl
          bg-slate-50 p-4"
        >
          <p className="text-sm text-slate-500">
            Backend connection
          </p>

          <p
            className={`mt-2 font-semibold ${
              status === "connected"
                ? "text-green-600"
                : status === "disconnected"
                  ? "text-red-600"
                  : "text-slate-500"
            }`}
          >
            {status}
          </p>
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Version {env.appVersion}
        </p>
      </section>
    </main>
  );
}