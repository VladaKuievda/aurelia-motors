
/*
 * Кореневий компонент AURELIA MOTORS.
 * Використовує спільний макет AppLayout.
 */

import AppLayout from "./components/layout/AppLayout";
import HomePage from "./pages/HomePage";
import "./App.css";

function App() {
  return (
    <AppLayout>
      <HomePage />
    </AppLayout>
  );
}

export default App;
