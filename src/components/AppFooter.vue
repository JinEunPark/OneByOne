<template>
  <footer class="footer">
    <div class="footer__inner">
      <section>
        <h3>Portfolio×Brief</h3>
        <p>Not a store. A portfolio-to-collaboration platform.</p>
      </section>

      <section>
        <h4>Platform</h4>
        <RouterLink to="/discover">Discover Designs</RouterLink>
        <RouterLink to="/for-designers">For Designers</RouterLink>
        <RouterLink to="/for-companies">For Companies</RouterLink>
      </section>

      <section>
        <h4>Company</h4>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </section>

      <section>
        <h4>Legal</h4>
        <a href="#">Terms</a>
        <a href="#">Privacy</a>
      </section>
    </div>
    <p class="footer__copy">© 2026 Portfolio×Brief. All rights reserved.</p>
  </footer>
</template>

<style scoped>
.footer {
  --footer-bg: var(--color-surface);
  --footer-border: var(--color-border);
  margin-top: 80px;
  border-top: 1px solid var(--footer-border);
  background: var(--footer-bg);
}

.footer__inner {
  width: min(100% - 32px, var(--container));
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  padding: 36px 0;
}

h3,
h4 {
  margin: 0 0 10px;
}

section {
  display: grid;
  gap: 8px;
}

p,
a {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 14px;
}

.footer__copy {
  width: min(100% - 32px, var(--container));
  margin: 0 auto;
  padding: 16px 0 26px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 13px;
  text-align: center;
}

@media (max-width: 900px) {
  .footer__inner {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .footer__inner {
    grid-template-columns: 1fr;
  }
}
</style>
