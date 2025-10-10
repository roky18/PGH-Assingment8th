import React from "react";
import AEror from "../assets/App-Error.png";
import { Link } from "react-router";

const AppNotFound = () => {
  return (
    <div className="bg-[#f5f5f5] max-w-[1600px] mx-auto flex flex-col items-center pt-15 p-10">
      <img className="m-4" src={AEror} alt="" />
      <h1 className="text-4xl font-semibold mt-15">OPPS!! APP NOT FOUND</h1>
      <p className="text-gray-500 mt-3">
        The App you are requesting is not found on our system. please try
        another apps
      </p>
      <Link to={"/apps"}>
        <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white flex mx-auto mb-6 mt-3 px-6">
          Go Back!
        </button>
      </Link>
    </div>
  );
};

export default AppNotFound;
