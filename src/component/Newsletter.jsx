import React from "react";
import Title from "./Title";
const Newsletter = () => {
  return (
    <>
      <div className="flex flex-col items-center px-6 md:px-16 lg:px:24 bg-slate-50 pt-20 pd-30 h-100">
        <div class="w-200 h-70 bg-slate-900 px-2 text-center text-white py-20 flex flex-col items-center justify-center rounded-e-4xl">
          <h1 class="max-w-lg font-semibold text-4xl/[44px] mt-2">
            <Title
              title="Stay Inspired"
              subtitle="Subscribe for better feature,service "
            />
          </h1>
          <div class="flex items-center justify-center mt-10 border border-slate-600 focus-within:outline focus-within:outline-indigo-600 text-sm rounded-full h-14 max-w-md w-full">
            <input
              type="text"
              class="bg-transparent outline-none rounded-full px-4 h-full flex-1"
              placeholder="Enter your email address"
            />
            <button class="bg-indigo-600 text-white rounded-full h-11 mr-1 px-8 flex items-center justify-center">
              Subscribe now
            </button>
          </div>
          <Title subtitle="By subscribing ,you agree to our privacy policy and consent to receive update " />
        </div>
      </div>
    </>
  );
};

export default Newsletter;
