import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (

    <nav className="w-full bg-[#111827] border-b border-gray-800 px-10 py-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-blue-500">
        TechNova Solutions
      </h1>

      <div className="flex gap-8 text-gray-300 font-medium items-center">

        <Link to="/">Home</Link>

        <Link to="/services">Services</Link>

        <Link to="/contact">Contact</Link>

        {token ? (

          <>

            <Link to="/dashboard">
              Dashboard
            </Link>
            <Link to="/leads">
              Leads
            </Link>

            <Link to="/manage-services">
              Manage Services
            </Link>

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-white"
            >
              Logout
            </button>

          </>

        ) : (

          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white"
          >
            Admin Login
          </Link>
          

        )}

      </div>

    </nav>
  );
}

export default Navbar;