// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Login from "./login";
// import { useAuth } from "../context/AuthProvider";
// import Logout from "./Logout";


// const Navbar = () => {

// const [authUser, setAuthUser] = useAuth()
//   console.log(authUser);
//   const navigate = useNavigate();
  
//   const [theme, setTheme] = useState(() => {
//     return localStorage.getItem("theme") || "light";
//   });

//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(prevTheme => (prevTheme === "light" ? "dark" : "light"));
//   };

//   // const handleSearch = (e) => {
//   //   e.preventDefault();
//   //   const query = e.target.search.value.trim();
//   //   if (query) {
//   //     navigate(`/search?query=${encodeURIComponent(query)}`);
//   //   }
//   // };

//   const navitem = (
//     <>
//       <li>
//         <Link to="/">Home</Link>
//       </li>
//       <li>
//         <Link to="/Cours">Courses</Link>
//       </li>
//       <li>
//         <Link to="/Contact">Contact</Link>
//       </li>
//       <li>
//         <Link to="/About">About</Link>
//       </li>
//     </>
//   );

//   return (
//     <div className="max-w-screen-2xl bg-base-300 container mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50">
//       <div className="navbar bg-base-300 shadow-sm">

//         <div className="navbar-start">
//           <div className="dropdown">
//             <label tabIndex={0} className="btn btn-ghost lg:hidden">
//               ☰
//             </label>
//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
//             >
//               {navitem}
//             </ul>
//           </div>

//           <Link to="/" className="text-2xl font-bold cursor-pointer">
//             bookstore
//           </Link>
//         </div>

//         <div className="navbar-end space-x-3">
//           <div className="navbar-center hidden lg:flex">
//             <ul className="menu menu-horizontal px-1">{navitem}</ul>
//           </div>

//           <div className="hidden md:block">
//             <form onSubmit={handleSearch} className="flex items-center">
//               <input
//                 type="search"
//                 name="search"
//                 placeholder="Search books..."
//                 className="input input-bordered w-48"
//                 required
//               />
//               <button type="submit" className="btn btn-primary ml-2">
//                 Search
//               </button>
//             </form>
//           </div>

//           <label className="swap swap-rotate cursor-pointer">
//             <input
//               type="checkbox"
//               className="hidden"
//               checked={theme === "dark"}
//               onChange={toggleTheme}
//             />

//             <svg
//               className="swap-off h-7 w-7 text-black"
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M21 12.79A9 9 0 1111.21 3
//          7 7 0 0021 12.79z"
//               />
//             </svg>

//             <svg
//               className="swap-on h-7 w-7 text-whit-400"
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M12 3v2m6.364 1.636l-1.414 1.414M21 12h-2
//          M18.364 18.364l-1.414-1.414M12 19v2
//          M6.05 17.95l1.414-1.414M3 12h2
//          M6.05 6.05l1.414 1.414"
//               />
//             </svg>
//           </label>

//           {
//             authUser? (<Logout/>              
//             ):(
//               <div>
//             <a
//               className="bg-black text-white px-3 py-2 rounded-md hover:bg-stone-600 duration-300"
//               onClick={() => document.getElementById("my_modal_3").showModal()}
//             >
//               Login
//             </a>
//             <Login />
//           </div>
//             )
            
//           }
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;



import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Login from "./login";
import { useAuth } from "../context/AuthProvider";
import Logout from "./Logout";


const Navbar = () => {

const [authUser, setAuthUser] = useAuth()
  console.log(authUser);
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === "light" ? "dark" : "light"));
  };

  const navitem = (
    <>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/Cours">Courses</Link>
      </li>
      <li>
        <Link to="/Contact">Contact</Link>
      </li>
      <li>
        <Link to="/About">About</Link>
      </li>
    </>
  );

  return (
    <div className="max-w-screen-2xl bg-base-300 container mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50">
      <div className="navbar bg-base-300 shadow-sm">

        <div className="navbar-start">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              ☰
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
            >
              {navitem}
            </ul>
          </div>

          <Link to="/" className="text-2xl font-bold cursor-pointer">
            bookstore
          </Link>
        </div>

        <div className="navbar-end space-x-3">
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{navitem}</ul>
          </div>

          <div className="hidden md:block">
            <label className="px-3 py-2 rounded-md flex gap-2 items-center input outline-none">
              <input type="search" required placeholder="Search" />
            </label>
          </div>

          <label className="swap swap-rotate cursor-pointer">
            <input
              type="checkbox"
              className="hidden"
              checked={theme === "dark"}
              onChange={toggleTheme}
            />

            <svg
              className="swap-off h-7 w-7 text-black"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 12.79A9 9 0 1111.21 3
         7 7 0 0021 12.79z"
              />
            </svg>

            <svg
              className="swap-on h-7 w-7 text-whit-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 3v2m6.364 1.636l-1.414 1.414M21 12h-2
         M18.364 18.364l-1.414-1.414M12 19v2
         M6.05 17.95l1.414-1.414M3 12h2
         M6.05 6.05l1.414 1.414"
              />
            </svg>
          </label>

          {
            authUser? (<Logout/>              
            ):(<div>
            <a
              className="bg-black text-white px-3 py-2 rounded-md hover:bg-stone-600 duration-300"
              onClick={() => document.getElementById("my_modal_3").showModal()}
            >
              Login
            </a>
            <Login />
          </div>
            )
            
          }
        </div>
      </div>
    </div>
  );
};

export default Navbar;