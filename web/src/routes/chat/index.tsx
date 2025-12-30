import { component$, useSignal, useVisibleTask$ } from "@builder.io/qwik";
import type { CSSProperties } from "@builder.io/qwik";
import {
  createClient,
  EventType,
  MsgType,
  RoomEvent,
  type MatrixEvent,
  type Room,
  //   type IRoomTimelineData,
} from "matrix-js-sdk";
import type { RoomMessageEventContent } from "matrix-js-sdk/lib/@types/events";

const ui: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at 20% 20%, #111827, #0b1220 45%, #060a12)",
    color: "#e5e7eb",
    fontFamily: "'Sora', 'Inter', system-ui, -apple-system, sans-serif",
  },
  shell: { maxWidth: "960px", margin: "0 auto", padding: "48px 24px 64px" },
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
  navLeft: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontWeight: 600,
  },
  pill: {
    padding: "8px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.06)",
    color: "#f9fafb",
    fontWeight: 600,
    textDecoration: "none",
    transition:
      "transform 120ms ease, background 120ms ease, border 120ms ease",
  },
  hero: {
    marginTop: "36px",
    marginBottom: "24px",
    display: "grid",
    gap: "14px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 12px",
    borderRadius: "999px",
    background: "rgba(94,234,212,0.14)",
    color: "#5ef3d1",
    border: "1px solid rgba(94,243,209,0.35)",
    fontSize: "14px",
    fontWeight: 600,
  },
  title: { fontSize: "34px", fontWeight: 700, margin: 0, color: "#f9fafb" },
  subtitle: { margin: 0, color: "#cbd5e1", lineHeight: 1.6 },
  card: {
    background:
      "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    display: "grid",
    gap: "14px",
  },
  field: { display: "grid", gap: "6px" },
  label: { fontWeight: 600, color: "#e5e7eb" },
  input: {
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.04)",
    color: "#f9fafb",
  },
  row: { display: "flex", gap: "10px", alignItems: "center" },
  button: {
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1px solid rgba(94,234,212,0.4)",
    background: "linear-gradient(135deg, #22d3ee, #7c3aed)",
    color: "#0b1220",
    fontWeight: 800,
    cursor: "pointer",
  },
  log: {
    marginTop: "8px",
    background: "rgba(0,0,0,0.35)",
    borderRadius: "14px",
    padding: "14px",
    border: "1px solid rgba(255,255,255,0.08)",
    minHeight: "140px",
    whiteSpace: "pre-wrap",
  },
  info: { color: "#cbd5e1" },
};

export default component$(() => {
  const loggedIn = useSignal(false);
  const roomId = useSignal("");
  const message = useSignal("");
  const log = useSignal<string[]>([]);

  useVisibleTask$(async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      loggedIn.value = false;
      return;
    }
    loggedIn.value = true;

    const mxToken = localStorage.getItem("matrix_access_token");
    const mxUserId = localStorage.getItem("matrix_user_id");
    if (!mxToken || !mxUserId) {
      log.value = [
        "Set matrix_access_token and matrix_user_id in localStorage first.",
      ];
      return;
    }

    const client = createClient({
      baseUrl: import.meta.env.PUBLIC_MATRIX_HOMESERVER,
      accessToken: mxToken,
      userId: mxUserId,
    });

    await client.startClient({ initialSyncLimit: 10 });

    client.on(
      RoomEvent.Timeline,
      (
        event: MatrixEvent,
        room?: Room,
        toStartOfTimeline?: boolean
        // _removed?: boolean,
        // _data?: IRoomTimelineData
      ) => {
        if (toStartOfTimeline || !room) return;
        if (event.getType() === EventType.RoomMessage) {
          const body = (event.getContent() as RoomMessageEventContent)?.body;
          if (body) {
            log.value = [...log.value, `[${room.roomId}] ${body}`];
          }
        }
      }
    );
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
            <span>Matrix Chat</span>
          </div>
          <a style={ui.pill} href="/">
            Home
          </a>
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
            Live Matrix channel
          </span>
          <h1 style={ui.title}>Drop messages into your Payload-powered room</h1>
          <p style={ui.subtitle}>
            Connect with your configured Matrix homeserver. Provide a room ID,
            type a message, and see live log updates as events arrive.
          </p>
        </section>

        <div style={ui.card}>
          {!loggedIn.value ? (
            <p style={ui.info}>Login with Zitadel first.</p>
          ) : (
            <>
              <div style={ui.field}>
                <label style={ui.label} for="room-id">
                  Room ID
                </label>
                <input
                  id="room-id"
                  value={roomId.value}
                  onInput$={(e) =>
                    (roomId.value = (e.target as HTMLInputElement).value)
                  }
                  placeholder="!your-room-id:homeserver"
                  style={ui.input}
                />
              </div>

              <div style={ui.row}>
                <input
                  style={{ ...ui.input, flex: 1 }}
                  value={message.value}
                  onInput$={(e) =>
                    (message.value = (e.target as HTMLInputElement).value)
                  }
                  placeholder="Type a message"
                />
                <button
                  type="button"
                  style={ui.button}
                  onClick$={async () => {
                    const mxToken = localStorage.getItem("matrix_access_token");
                    const mxUserId = localStorage.getItem("matrix_user_id");
                    if (
                      !mxToken ||
                      !mxUserId ||
                      !roomId.value ||
                      !message.value.trim()
                    )
                      return;

                    const client = createClient({
                      baseUrl: import.meta.env.PUBLIC_MATRIX_HOMESERVER,
                      accessToken: mxToken,
                      userId: mxUserId,
                    });

                    const content: RoomMessageEventContent = {
                      msgtype: MsgType.Text,
                      body: message.value,
                    };

                    await client.sendEvent(
                      roomId.value,
                      EventType.RoomMessage,
                      content,
                      ""
                    );
                    message.value = "";
                  }}
                >
                  Send
                </button>
              </div>

              <div style={ui.log}>
                {log.value.join("\n") || "Waiting for messages…"}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
});
