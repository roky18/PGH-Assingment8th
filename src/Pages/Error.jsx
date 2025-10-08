import React from "react";
import error from "../assets/error-404.png";
import { Link } from "react-router";

const Error = () => {
  return (
    <div className="bg-[#f5f5f5] max-w-[1600px] mx-auto flex flex-col items-center pt-15 p-10">
      <img className="m-4" src={error} alt="" />
      <h1 className="text-4xl font-semibold mt-15">Oops, page not found!</h1>
      <p className="text-gray-500 mt-3">
        The page you are looking for is not available.
      </p>
      <Link to={"/"}>
        <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white flex mx-auto mb-6 mt-3 px-6">
          Go Back!
        </button>
      </Link>
    </div>
  );
};

export default Error;
