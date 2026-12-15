import { Outlet } from "react-router-dom";
import { Navbar } from "./Components/Navbar/Navbar";

function App() {
  return (
    <section>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </section>
  );
}

export default App;
