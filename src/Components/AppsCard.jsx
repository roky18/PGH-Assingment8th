import React from "react";
import str from "../assets/icon-ratings.png";
import dload from "../assets/icon-downloads.png";
import { Link } from "react-router";

const AppsCard = ({ app }) => {
  const { image, title, downloads, ratingAvg, id } = app;

  return (
    <Link to={`/app/${id}`}>
      <div className="card bg-base-100 w-96 h-80 object-cover shadow-xl p-4 hover:scale-105 transition ease-in-out ">
        <figure>
          <img className="rounded-xl" src={image} />
        </figure>
        <div className="card-body ">
          <h2 className="card-title">{title}</h2>
        </div>
        <div className="flex justify-between">
          <div className="flex gap-1 rounded-md items-center bg-[#f1f5e8] p-1 text-green-500 font-semibold">
            <div>
              <img className="w-5" src={dload} />
            </div>
            <div>{downloads}M</div>
          </div>
          <div className="flex gap-1 rounded-md items-center bg-[#fff0e1] p-1 text-amber-500 font-semibold">
            <div>
              <img className="w-5" src={str} />
            </div>
            <div>{ratingAvg}</div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppsCard;
