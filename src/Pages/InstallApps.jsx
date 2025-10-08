import React from "react";

const InstallApps = () => {
  return (
    <div className="max-w-[1600px] mx-auto bg-[#f5f5f5] ">
      <div className="flex flex-col items-center justify-center p-6 py-15">
        <h1 className="text-4xl font-bold">Your Installed Apps</h1>
        <p className="text-gray-500 text-xs">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center p-4">
        <div className="font-semibold">Apps Found</div>
        <button>short</button>
      </div>
    </div>
  );
};

export default InstallApps;
