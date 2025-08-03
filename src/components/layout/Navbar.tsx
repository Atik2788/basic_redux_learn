import { Link } from "react-router";
import logo from "../../assets/logo.svg";
import { ModeToggle } from "../mode-toggler";

export default function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto  h-16 flex justify-between items-center gap-3 px-5">
      <div className="flex gap-5">
        <Link to="/" className=" flex justify-center items-center">
          <div className="flex items-center ">
            <img className="w-16" src={logo}></img>
            <span className="font-bold ml-2">Sky</span>Master
          </div>
        </Link>

        <div className="flex gap-4">
          <Link to="/tasks">Tasks</Link>
          <Link to="/users">User</Link>
        </div>
      </div>

      <div className="ml-20">
        <ModeToggle />
      </div>
    </nav>
  );
}
