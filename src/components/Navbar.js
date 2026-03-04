import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { auth, logout } = useAuth();

  return (
    <nav className="fixed w-full bg-black text-white px-10 py-4 flex justify-between items-center z-50">
      <Link to="/" className="text-2xl font-bold italic">
        Shootly
      </Link>

      <div className="space-x-8">
        <Link to="/">HOME</Link>
        <Link to="/browse">BROWSE</Link>

        {!auth?.token ? (
          <>
            <Link to="/login">LOGIN</Link>
            <Link to="/register">REGISTER</Link>
          </>
        ) : (
          <>
            <Link
              to={
                auth.role === "photographer"
                  ? "/photographer-dashboard"
                  : "/client-dashboard"
              }
            >
              DASHBOARD
            </Link>
            <button onClick={logout} className="text-red-500">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;