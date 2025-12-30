import {
  component$,
  Resource,
  useResource$,
  useSignal,
  useVisibleTask$,
} from "@builder.io/qwik";
import type { CSSProperties } from "@builder.io/qwik";
import { payloadClient } from "../lib/payload";

const ui: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at 20% 20%, #111827, #0b1220 45%, #060a12)",
    color: "#e5e7eb",
    fontFamily: "'Sora', 'Inter', system-ui, -apple-system, sans-serif",
  },
  shell: {
    maxWidth: "960px",
    margin: "0 auto",
    padding: "48px 24px 64px",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "14px 18px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.06)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
    backdropFilter: "blur(12px)",
    position: "sticky",
    top: "16px",
    zIndex: 10,
  },
  navLeft: { display: "flex", alignItems: "center", gap: "10px", fontWeight: 600 },
  navLinks: { display: "flex", gap: "10px" },
  pill: {
    padding: "8px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.06)",
    color: "#f9fafb",
    fontWeight: 600,
    textDecoration: "none",
    transition: "transform 120ms ease, background 120ms ease, border 120ms ease",
  },
  ghostBtn: {
    padding: "8px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "transparent",
    color: "#f9fafb",
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 120ms ease, border 120ms ease",
  },
  hero: {
    marginTop: "36px",
    marginBottom: "28px",
    display: "grid",
    gap: "16px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 12px",
    borderRadius: "999px",
    background: "rgba(45,212,191,0.12)",
    color: "#5ef3d1",
    border: "1px solid rgba(94,243,209,0.35)",
    fontSize: "14px",
    fontWeight: 600,
  },
  title: { fontSize: "36px", fontWeight: 700, color: "#f9fafb", margin: 0 },
  subtitle: { margin: "0", color: "#cbd5e1", lineHeight: 1.5 },
  card: {
    background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "18px",
    padding: "24px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "12px",
  },
  cardTitle: { margin: 0, fontSize: "22px", fontWeight: 700, color: "#f9fafb" },
  meta: { color: "#cbd5e1", margin: "0 0 12px" },
  variants: { display: "grid", gap: "12px", marginTop: "12px" },
  variantRow: {
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.02)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
  },
  variantName: { fontWeight: 700, color: "#f9fafb" },
  variantPrice: { color: "#cbd5e1", fontSize: "14px" },
  stock: {
    padding: "8px 12px",
    borderRadius: "10px",
    fontWeight: 700,
    fontSize: "13px",
  },
  stockIn: { background: "rgba(74,222,128,0.15)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.5)" },
  stockOut: { background: "rgba(248,113,113,0.15)", color: "#f87171", border: "1px solid rgba(248,113,113,0.5)" },
};

const QUERY = /* GraphQL */ `
  query Products {
    Products(limit: 1) {
      docs {
        id
        title
        description
        variants {
          sku
          name
          price
          inStock
        }
      }
    }
  }
`;

export default component$(() => {
  const isLoggedIn = useSignal(false);

  // Runs only in the browser, after hydration
  useVisibleTask$(() => {
    try {
      const token =
        typeof localStorage !== "undefined"
          ? localStorage.getItem("access_token")
          : null;

      isLoggedIn.value = !!token;
    } catch {
      isLoggedIn.value = false;
    }
  });

  const productResource = useResource$(async () => {
    const client = payloadClient();
    const data = await client.request(QUERY);
    return data?.Products?.docs?.[0] ?? null;
  });

  return (
    <div style={ui.page}>
      <div style={ui.shell}>
        <nav style={ui.nav}>
          <div style={ui.navLeft}>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                boxShadow: "0 0 18px rgba(99,102,241,0.7)",
              }}
            />
            <span>Payload Storefront</span>
          </div>

          <div style={ui.navLinks}>
            <a style={ui.pill} href="/chat">
              Chat
            </a>
            {!isLoggedIn.value && (
              <a style={ui.pill} href="/auth/login">
                Login
              </a>
            )}
            {isLoggedIn.value && (
              <button
                type="button"
                style={ui.ghostBtn}
                onClick$={() => {
                  localStorage.removeItem("access_token");
                  location.reload();
                }}
              >
                Logout
              </button>
            )}
          </div>
        </nav>

        <section style={ui.hero}>
          <span style={ui.badge}>
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#5ef3d1",
              }}
            />
            Live product preview
          </span>
          <h1 style={ui.title}>Crafted experiences, powered by Payload</h1>
          <p style={ui.subtitle}>
            Browse the latest product pulled directly from your Payload backend.
            Variants, pricing, and inventory update here in real time.
          </p>
        </section>

        <Resource
          value={productResource}
          onPending={() => (
            <div style={ui.card}>
              <p style={ui.meta}>Loading product…</p>
            </div>
          )}
          onRejected={(err) => (
            <div style={ui.card}>
              <p style={ui.meta}>Error: {String(err)}</p>
            </div>
          )}
          onResolved={(product) =>
            product ? (
              <div style={ui.card}>
                <div style={ui.cardHeader}>
                  <h2 style={ui.cardTitle}>{product.title}</h2>
                  <span style={{ ...ui.badge, background: "rgba(99,102,241,0.14)", color: "#c7d2fe", borderColor: "rgba(129,140,248,0.5)" }}>
                    Featured
                  </span>
                </div>
                <p style={ui.meta}>{product.description}</p>

                <div style={ui.variants}>
                  {product.variants?.map((v: any) => (
                    <div key={v.sku} style={ui.variantRow}>
                      <div>
                        <div style={ui.variantName}>{v.name}</div>
                        <div style={ui.variantPrice}>SKU: {v.sku}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={ui.variantPrice}>Price</div>
                        <div style={{ fontWeight: 700, color: "#f9fafb" }}>${v.price}</div>
                      </div>
                      <span
                        style={{
                          ...ui.stock,
                          ...(v.inStock ? ui.stockIn : ui.stockOut),
                        }}
                      >
                        {v.inStock ? "In stock" : "Out of stock"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={ui.card}>
                <p style={ui.meta}>No product found. Add one in Payload admin.</p>
              </div>
            )
          }
        />
      </div>
    </div>
  );
});
