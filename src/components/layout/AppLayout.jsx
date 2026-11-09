
import Header from "./Header";

// Спільний каркас сторінок AURELIA MOTORS
export default function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Header />

      <main id="home" className="main-content">
        {children}
      </main>

      <footer className="site-footer" id="contact">
        <p>© 2026 AURELIA MOTORS. Beyond the Drive.</p>
      </footer>
    </div>
  );
}
