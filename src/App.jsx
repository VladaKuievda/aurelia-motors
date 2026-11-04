
/*
 * Кореневий компонент AURELIA MOTORS.
 */

import HomePage from "./pages/HomePage";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <a href="#" className="logo">
          AURELIA <span>MOTORS</span>
        </a>

        <nav className="navigation">
          <a href="#">Головна</a>
          <a href="#catalog">Автомобілі</a>
        </nav>
      </header>

      <HomePage />

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} AURELIA MOTORS
        </p>
        <p>Luxury Automotive Experience</p>
      </footer>
    </div>
  );
}

export default App;
