"use client";

import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import EffectsProvider from "@/components/effects/EffectsProvider";

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  // Remove any extension-added classes during hydration
  useEffect(() => {
    // This runs only on the client after hydration
    document.body.className = "antialiased font-nunito";
  }, []);

  return (
    <EffectsProvider>
      <Layout>
        {children}
      </Layout>
    </EffectsProvider>
  );
}
