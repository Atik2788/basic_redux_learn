
import { Outlet } from "react-router";
import Navbar from "./components/layout/Navbar";

function App() {
  return (
    <div className=" min-h-svh flex-col items-center justify-cente ">
      <Navbar/>
      <div className="mt-10">
        <Outlet/>
      </div>
    </div>
  );
}

export default App;
