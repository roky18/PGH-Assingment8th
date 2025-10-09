import React from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import str from "../assets/icon-ratings.png";
import dload from "../assets/icon-downloads.png";
import like from "../assets/icon-review.png";

const AppsDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApps();
  const app = apps.find((a) => a.id === Number(id));
  if (loading) return <p>Loading..........</p>;
  const {
    image,
    title,
    downloads,
    ratingAvg,
    companyName,
    size,
    reviews,
    description,
  } = app;

  return (
    <div>
      <div className="hero-content max-w-[1600px] mx-auto flex-col lg:flex-row  bg-[#f5f5f5]">
        <img src={image} className="max-w-sm rounded-lg " />
        <div className="pl-5">
          <h1 className="text-4xl font-bold">{title}</h1>
          <p className="text-gray-500 font-semibold">
            Developed by <span className="text-[#773fe8]">{companyName}</span>
          </p>
          <div className="my-5 flex gap-10 border-t-2 border-gray-300 md:pr-120  ">
            <aside>
              <img className="w-7 mt-4" src={dload} />
              <p className="text-gray-700 text-xs">Downloads</p>
              <span className="text-2xl font-extrabold">{downloads}M </span>
            </aside>
            <aside>
              <img className="w-7 mt-4" src={str} />
              <p className="text-gray-700 text-xs">Average Ratings</p>
              <span className="text-2xl font-extrabold">{ratingAvg}</span>
            </aside>
            <aside>
              <img className="w-7 mt-4" src={like} />
              <p className="text-gray-700 text-xs">Total Reviews</p>
              <span className="text-2xl font-extrabold">{reviews}K</span>
            </aside>
          </div>
          <button className="btn bg-[#00d390] text-white ">
            Install Now ({size} MB)
          </button>
        </div>
      </div>
      <div className="max-w-[1600px] mx-auto px-10 bg-[#f5f5f5]">
        <h1 className="font-bold ">Ratings</h1>
      </div>
      <div className="max-w-[1600px] mx-auto py-5 px-10 bg-[#f5f5f5]">
        <h1 className="font-bold py-4">Description</h1>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
};

export default AppsDetails;
