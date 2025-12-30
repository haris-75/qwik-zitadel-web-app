import { component$ } from "@builder.io/qwik";
import styles from "./header.module.css";

export default component$(() => {
  return (
    <header class={styles.header}>
      <div class={styles.bar}>
        <a class={styles.brand} href="/">
          <span class={styles.glowDot} />
          <span class={styles.brandText}>Payload Storefront</span>
        </a>
        <nav>
          <ul class={styles.links}>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/chat">Chat</a>
            </li>
            <li>
              <a href="https://qwik.dev/docs/core/overview/" target="_blank">
                Docs
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
});
