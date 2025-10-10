import React, { useState } from "react";
import useApps from "../Hooks/useApps";
import str from "../assets/icon-ratings.png";
import dload from "../assets/icon-downloads.png";
import { Link } from "react-router";
import AppNotFound from "./AppNotFound";

const Apps = () => {
  const [search, setSearch] = useState("");

  const { apps } = useApps();
  const trem = search.trim().toLocaleLowerCase();

  const searchApps = trem
    ? apps.filter((apps) => apps.title.toLocaleLowerCase().includes(trem))
    : apps;

  return (
    <div className="max-w-[1600px] mx-auto">
      <div className="flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-bold">Our All Applications</h1>
        <p className="text-gray-500 text-xs">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="flex justify-between items-center p-4">
        {search.trim() === "" || searchApps.length > 0 ? (
          <div className="font-semibold">({apps.length})Apps Found</div>
        ) : (
          <div className="font-semibold">Apps Not Found</div>
        )}

        <label className="input">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder=" Search Apps"
            name=""
            id=""
          />
        </label>
      </div>
      {searchApps.length === 0 ? (
        <AppNotFound></AppNotFound>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 px-4 gap-8">
          {searchApps.map((app) => (
            <Link key={app.id} to={`/app/${app.id}`}>
              <div className="card bg-base-100 w-96 h-80 object-cover shadow-xl p-4 hover:scale-105 transition ease-in-out ">
                <figure>
                  <img className="rounded-xl" src={app.image} />
                </figure>
                <div className="card-body ">
                  <h2 className="card-title">{app.title}</h2>
                </div>
                <div className="flex justify-between">
                  <div className="flex gap-1 rounded-md items-center bg-[#f1f5e8] p-1 text-green-500 font-semibold">
                    <div>
                      <img className="w-5" src={dload} />
                    </div>
                    <div>{app.downloads}M</div>
                  </div>
                  <div className="flex gap-1 rounded-md items-center bg-[#fff0e1] p-1 text-amber-500 font-semibold">
                    <div>
                      <img className="w-5" src={str} />
                    </div>
                    <div>{app.ratingAvg}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
