import React from "react";
import banner from "../assets/hero.png";
import plyst from "../assets/Playstore.png";
import Appst from "../assets/Appstore.png";
import { Link } from "react-router";
import AppsCard from "../Components/AppsCard";
import useApps from "../Hooks/useApps";

const Home = () => {
  const { apps, loading, error } = useApps();

  const trendingapps = apps.slice(0, 8);

  return (
    <div className="max-w-[1600px] mx-auto">
      <div className="banner">
        <div className="bannerText ">
          <div className="hero bg-base-200">
            <div className="hero-content text-center">
              <div>
                <h1 className="text-5xl font-bold">
                  We Build <br />{" "}
                  <span className="font-extrabold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                    Productive
                  </span>{" "}
                  Apps
                </h1>
                <p className="py-6 text-gray-500">
                  At HERO.IO , we craft innovative apps designed to make
                  everyday life simpler, smarter, and more exciting. Our goal is
                  to turn your ideas into digital experiences that truly make an
                  impact.
                </p>
                <div className="flex gap-6 justify-center">
                  <a
                    href="https://play.google.com/store/games?hl=en"
                    target="blank"
                  >
                    <button className="btn px-4 py-6 bg-white text-black border-[#e5e5e5]">
                      <span>
                        <img src={plyst} alt="" />
                      </span>
                      Google Play
                    </button>
                  </a>
                  <a href="https://www.apple.com/app-store/" target="blank">
                    <button className="btn px-4 py-6 bg-white text-black border-[#e5e5e5]">
                      <span>
                        <img src={Appst} alt="" />
                      </span>
                      App Store
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bannerPNG flex justify-center hero bg-base-200">
          <img src={banner} alt="" />
        </div>
        <div className="bannerUnText bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white ">
          <h1 className="text-5xl font-semibold py-10 px-4 flex  justify-center">
            Trusted by Millions, Built for You
          </h1>
          <div className="flex flex-col md:flex-row justify-center gap-20 pb-10">
            <div className="flex flex-col items-center ">
              <p className="text-gray-300">Total Downloads</p>
              <h1 className="text-7xl font-bold">29.6M</h1>
              <p className="text-gray-300">21% more than last month</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-gray-300">Total Reviews</p>
              <h1 className="text-7xl font-bold">906K</h1>
              <p className="text-gray-300">46% more than last month </p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-gray-300">Active Apps</p>
              <h1 className="text-7xl font-bold">132+</h1>
              <p className="text-gray-300">31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div>
          <h1 className="text-5xl font-semibold pt-10 pb-5 flex justify-center">
            Trending Apps
          </h1>
          <p className="text-gray-500 flex justify-center pb-10">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 px-4 gap-8">
          {trendingapps.map((app) => (
            <AppsCard key={app.id} app={app}></AppsCard>
          ))}
        </section>
      </div>
      <Link to="/apps">
        <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white flex mx-auto my-12">
          Show All
        </button>
      </Link>
    </div>
  );
};

export default Home;
