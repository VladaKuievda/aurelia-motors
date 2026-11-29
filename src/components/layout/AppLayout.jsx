import { Outlet } from "react-router-dom";
import Header from "./Header";

// Спільний каркас сторінок AURELIA MOTORS
export default function AppLayout() {
  return (
    <div className="app-layout">
      <Header />

      {/* Вміст активної сторінки */}
      <main id="home" className="main-content">
        <Outlet />
      </main>

      <footer className="site-footer" id="contact">
        <p>© 2026 AURELIA MOTORS. Beyond the Drive.</p>
      </footer>
    </div>
  );
}