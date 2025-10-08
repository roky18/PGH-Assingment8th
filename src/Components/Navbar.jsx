import React from "react";
import Logo from "../assets/logo.png";
import git from "../assets/Vector.png";
import { Link } from "react-router";
const Navbar = () => {
  return (
    <div className="max-w-[1600px] mx-auto">
      <div className="navbar bg-base-100">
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
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to={"/"}>
                  <a className="font-semibold">Home</a>
                </Link>
              </li>
              <li>
                <ul className="p-2">
                  <Link to={"/apps"}>
                    <li>
                      <a className="font-semibold">Apps</a>
                    </li>
                  </Link>

                  <Link to={"/installapps"}>
                    <li>
                      <a className="font-semibold">Installation</a>
                    </li>
                  </Link>
                </ul>
              </li>
            </ul>
          </div>
          <Link to={"/"}>
            <div className="flex items-center">
              <img className="h-10 w-10" src={Logo} alt="" />
              <a className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent text-xl font-bold">
                HERO.IO
              </a>
            </div>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu font-semibold menu-horizontal px-1">
            <Link to={"/"}>
              <li>
                <a>Home</a>
              </li>
            </Link>
            <Link to={"/apps"}>
              <li>
                <summary>Apps</summary>
              </li>
            </Link>
            <Link to={"/installapps"}>
              <li>
                <a>Installation</a>
              </li>
            </Link>
          </ul>
        </div>
        <div className="navbar-end">
          <a
            href="https://github.com/roky18"
            target="blank"
            className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white"
          >
            <span>
              {" "}
              <img src={git} alt="" />
            </span>
            Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
