import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import AuthContext from "../contexts/AuthContext";
import Swal from "sweetalert2";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    Swal.fire({
      title: "Are you sure you want to logout?",
      text: "You will need to log in again to access your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff0000",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, logout",
      cancelButtonText: "Cancel",
      background: "#fff",
      color: "#333",
      iconColor: "#ff0000",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await logout();
          Swal.fire({
            title: "Logged out!",
            text: "You have been successfully logged out.",
            icon: "success",
            showConfirmButton: false,
            // confirmButtonColor: "#ff0000",
            timer: 2000,
          });
          navigate("/");
        } catch (error) {
          Swal.fire({
            title: "Logout Failed",
            text: `An error occurred during logout : ${error.message}.`,
            icon: "error",
            confirmButtonColor: "#ff0000",
            showConfirmButton: true,
          });
        }
      }
    });
  };

  const navLinks = (
    <>
      <li>
        <NavLink to="/" style={{ color: "#faa82d" }}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/available-foods" style={{ color: "#faa82d" }}>
          Available Foods
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="/add-food" style={{ color: "#faa82d" }}>
              Add Food
            </NavLink>
          </li>
          <li>
            <NavLink to="/my-foods" style={{ color: "#faa82d" }}>
              Manage My Foods
            </NavLink>
          </li>
          <li>
            <NavLink to="/food-requests" style={{ color: "#faa82d" }}>
              My Food Request
            </NavLink>
          </li>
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              {navLinks}
            </ul>
          </div>
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-10 md:w-13 h-10 md:h-13"
            />
            <span className="hidden sm:inline text-2xl md:text-4xl font-bold text-[#faa82d] font-chango">
              ShareMeal
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex gap-4 text-xl">{navLinks}</ul>
        </div>

        {/* User Info / Auth Buttons */}
        <div className="navbar-end">
          {user ? (
            <div className="flex items-center gap-3">
              <div
                className="tooltip tooltip-bottom"
                data-tip={user.displayName || "User"}
              >
                <div className="avatar">
                  <div className="ring-[#faa82d] ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
                    <img
                      src={
                        user.photoURL || "https://i.ibb.co/wZpKwzWm/profile.jpg"
                      }
                      alt="Profile"
                    />
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-outline hover:bg-[#faa82d] hover:text-white border-[#faa82d] text-[#faa82d] border-2"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link
                to="/login"
                className="btn  bg-[#faa82d] text-white hover:bg-white border-[#faa82d]  hover:text-[#faa82d] border-2"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-outline hover:bg-[#faa82d] hover:text-white border-[#faa82d] text-[#faa82d] border-2"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
