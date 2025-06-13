import { useContext } from "react";
import { Link } from "react-router";
import AuthContext from "../contexts/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const navLinks = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/available-foods">Available Foods</Link></li>
      {user && (
        <>
          <li><Link to="/add-food">Add Food</Link></li>
          <li><Link to="/my-foods">Manage My Foods</Link></li>
          <li><Link to="/food-requests">My Food Request</Link></li>
        </>
      )}
    </>
  );

  return (
    <header className="w-11/12 mx-auto">
      <div className="navbar bg-base-100">
        {/* Mobile Menu */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              {navLinks}
            </ul>
          </div>
          <Link to="/" className="btn btn-ghost text-xl">FoodShare</Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navLinks}
          </ul>
        </div>

        {/* User Info / Auth Buttons */}
        <div className="navbar-end">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="tooltip tooltip-bottom" data-tip={user.displayName || "User"}>
                <img
                  src={user.photoURL || "https://i.ibb.co/wZpKwzWm/profile.jpg"}
                  alt="Profile"
                  className="w-8 h-8 rounded-full border"
                />
              </div>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm mr-2">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Signup</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
