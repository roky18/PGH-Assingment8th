import React from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import str from "../assets/icon-ratings.png";
import dload from "../assets/icon-downloads.png";
import like from "../assets/icon-review.png";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const AppsDetails = () => {
  const [install, setInstall] = useState(false);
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
    ratings,
  } = app;
  const handleinstall = () => {
    const existingList = JSON.parse(localStorage.getItem("install"));
    let updateList = [];
    if (existingList) {
      const isDubble = existingList.some((p) => p.id === app.id);

      if (isDubble) {
        toast.error("Already Installed ❔☹😞😟");
        return;
      }

      updateList = [...existingList, app];
    } else {
      updateList.push(app);
    }
    localStorage.setItem("install", JSON.stringify(updateList));
    setInstall(true);
    toast.success("Install successfully ✔😀🙂🤗");
  };

  return (
    <div>
      <ToastContainer position="top-center"></ToastContainer>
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
          <button
            onClick={handleinstall}
            disabled={install}
            className="btn bg-[#00d390] text-white "
          >
            {install ? "Installed" : `Install Now (${size} MB)`}
          </button>
        </div>
      </div>
      <div className="max-w-[1600px] mx-auto px-10 bg-[#f5f5f5]">
        <h1 className="font-bold ">Ratings</h1>

        <div className="bg-[#f5f5f5] border rounded-xl p-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={[...ratings].reverse()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Legend />

              <Bar
                dataKey="count"
                fill="#ff8811"
                activeBar={<Rectangle fill="gold" stroke="purple" />}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="max-w-[1600px] mx-auto py-5 px-10 bg-[#f5f5f5]">
        <h1 className="font-bold py-4">Description</h1>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
};

export default AppsDetails;
