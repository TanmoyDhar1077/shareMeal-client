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
            timer: 2000,
          });
          navigate("/");
        } catch (error) {
          Swal.fire({
            title: "Logout Failed",
            text: `An error occurred: ${error.message}`,
            icon: "error",
            confirmButtonColor: "#ff0000",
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
    <header className="w-11/12 mx-auto max-w-7xl">
      <div className="navbar bg-base-100 flex flex-wrap justify-between items-center py-3">
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-3">
          <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                color="#faa82d"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[100] p-2 shadow bg-base-100 rounded-box w-52"
            >
              {navLinks}
            </ul>
          </div>

          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="w-10 h-10" />
            <span className="text-2xl font-bold text-[#faa82d] font-chango hidden sm:inline">
              ShareMeal
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center">
          <ul className="menu menu-horizontal gap-6 text-lg">{navLinks}</ul>
        </div>

        {/* Auth Controls */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div
                className="tooltip tooltip-bottom tooltip-warning"
                data-tip={`${user.displayName || "User"}\n${
                  user.email || "Email"
                }`}
              >
                <div className="avatar">
                  <div className="w-10 rounded-full ring-2 ring-offset-2 ring-[#faa82d] ring-offset-base-100">
                    <img
                      src={
                        user.photoURL || "https://i.ibb.co/wZpKwzWm/profile.jpg"
                      }
                      alt="User"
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
            </>
          ) : (
            <div className="flex gap-2">
              <Link
                to="/login"
                className="btn bg-[#faa82d] text-white hover:bg-white border-[#faa82d] hover:text-[#faa82d] border-2"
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
