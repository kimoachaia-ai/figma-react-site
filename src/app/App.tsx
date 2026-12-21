import { useEffect, useState } from "react";
import { BrowserRouter, useRoutes } from "react-router";
import { Toaster } from "sonner";
import { appRoutes } from "./routes";

function AppRoutes() {
  return useRoutes(appRoutes);
}

/**
 * Sonner renders a live region on the client that has no server counterpart,
 * so mount it after hydration to keep the hydrated tree identical to the
 * prerendered HTML (React would otherwise discard the server markup).
 */
function ClientToaster() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <Toaster position="bottom-center" richColors theme="dark" />;
}

export default function App() {
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
      <ClientToaster />
    </>
  );
}
