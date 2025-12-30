import { component$, useVisibleTask$ } from "@builder.io/qwik";
import type { CSSProperties } from "@builder.io/qwik";
import { exchangeCodeForTokens } from "~/lib/oidc";

const ui: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#0b1220",
    color: "#e5e7eb",
    fontFamily: "'Sora', 'Inter', system-ui, -apple-system, sans-serif",
    display: "grid",
    placeItems: "center",
    padding: "24px",
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "16px",
    padding: "18px 20px",
    width: "min(420px, 100%)",
    textAlign: "center",
    boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
    display: "grid",
    gap: "10px",
    alignItems: "center",
    justifyItems: "center",
  },
  spinner: { width: "34px", height: "34px" },
  text: { margin: "0", fontSize: "15px", color: "#cbd5e1" },
  strong: { color: "#f9fafb", fontWeight: "700" },
};

export default component$(() => {
  useVisibleTask$(async () => {
    const url = new URL(location.href);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");

    const expectedState = sessionStorage.getItem("oidc_state");
    const verifier = sessionStorage.getItem("pkce_verifier");

    if (!code || !state || !verifier || state !== expectedState) {
      location.href = "/";
      return;
    }

    const tokens = await exchangeCodeForTokens({
      issuer: import.meta.env.PUBLIC_ZITADEL_ISSUER,
      clientId: import.meta.env.PUBLIC_ZITADEL_CLIENT_ID,
      redirectUri: import.meta.env.PUBLIC_ZITADEL_REDIRECT_URI,
      code,
      codeVerifier: verifier,
    });

    localStorage.setItem("access_token", tokens.access_token);
    if (tokens.refresh_token) {
      localStorage.setItem("refresh_token", tokens.refresh_token);
    }

    sessionStorage.removeItem("pkce_verifier");
    sessionStorage.removeItem("oidc_state");

    location.href = "/";
  });

  return (
    <div style={ui.page}>
      <div style={ui.card}>
        <svg
          style={ui.spinner}
          viewBox="0 0 50 50"
          role="img"
          aria-label="Loading"
        >
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="#22d3ee"
            stroke-width="5"
            stroke-linecap="round"
            stroke-dasharray="90 140"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 25 25"
              to="360 25 25"
              dur="1s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
        <p style={ui.text}>
          <span style={ui.strong}>Completing sign-in</span> and securing your session…
        </p>
      </div>
    </div>
  );
});
