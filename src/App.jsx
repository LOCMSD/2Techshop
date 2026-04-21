import "./App.css";
import { Outlet } from "react-router-dom";
import NavItems from "./components/NavItems";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <NavItems />
      <div className="min-vh-100" style={{backgroundColor:'#f9fafb'}}>
      <Outlet />
      </div>
      <Footer />
    </>
  );
}

export default App;
