import React, { useEffect, useState } from "react";
import str from "../assets/icon-ratings.png";
import dload from "../assets/icon-downloads.png";
import { toast, ToastContainer } from "react-toastify";

const InstallApps = () => {
  const [installList, setInstallList] = useState([]);

  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("install"));
    if (saveList) setInstallList(saveList);
  }, []);

  const handleRemove = (id) => {
    const existingList = JSON.parse(localStorage.getItem("install"));
    let updateList = existingList.filter((p) => p.id !== id);

    setInstallList(updateList);
    localStorage.setItem("install", JSON.stringify(updateList));
    toast.warning("Unistall successfully ❌😥😥😫 ");
  };

  return (
    <div className="max-w-[1600px] mx-auto bg-[#f5f5f5] ">
      <ToastContainer position="top-center"></ToastContainer>
      <div className="flex flex-col items-center justify-center p-6 py-15">
        <h1 className="text-4xl font-bold">Your Installed Apps</h1>
        <p className="text-gray-500 text-center text-md mt-4">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between  text-center px-7">
        <div className="font-semibold text-2xl">
          {installList.length} Apps Found
        </div>
        <button>short</button>
      </div>
      {installList.map((r) => (
        <div>
          <section className="flex m-6 items-center justify-between px-3 py-4 rounded-xl bg-[#ffffff]">
            <div className="flex items-center gap-4">
              <img
                className="w-20 h-20 object-cover rounded-xl"
                src={r.image}
              />
              <div>
                <h1 className="font-semibold pt-2 text-xl md:text-3xl">
                  {r.title}
                </h1>
                <legend className="flex p-2 gap-3 md:gap-4">
                  <span className="flex items-center gap-1">
                    <img className="w-3 h-3" src={dload} />
                    <h3 className="text-xs text-green-500">{r.downloads}M</h3>
                  </span>
                  <span className="flex items-center gap-1">
                    <img className="w-3 h-3" src={str} />
                    <h3 className="font-semibold text-xs text-amber-500">
                      {r.ratingAvg}
                    </h3>
                  </span>
                  <h3 className="text-gray-500 text-xs">{r.size} MB</h3>
                </legend>
              </div>
            </div>
            <button
              onClick={() => handleRemove(r.id)}
              className="btn bg-[#00d390] text-white "
            >
              Uninstall
            </button>
          </section>
        </div>
      ))}
    </div>
  );
};

export default InstallApps;
