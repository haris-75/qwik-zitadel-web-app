import { component$ } from "@builder.io/qwik";
import { useServerTimeLoader } from "../../../routes/layout";
import styles from "./footer.module.css";

export default component$(() => {
  const serverTime = useServerTimeLoader();

  return (
    <footer class={styles.footer}>
      <div class={styles.bar}>
        <div class={styles.brand}>
          <span class={styles.glowDot} />
          <span>Payload Storefront</span>
        </div>
        <div class={styles.meta}>
          <a href="https://www.builder.io/" target="_blank" class={styles.anchor}>
            Made with Builder.io
          </a>
          <span class={styles.time}>{serverTime.value.date}</span>
        </div>
      </div>
    </footer>
  );
});
