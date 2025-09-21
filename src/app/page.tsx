"use client";
import React from "react";

const FirePage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center 
      bg-gradient-to-r from-red-700 to-orange-500 text-white px-8">
      
      {/* Content Section */}
      <section className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl">
        
        {/* Text Side */}
        <div className="max-w-lg space-y-6">
          <h1 className="text-5xl font-extrabold">The Power of Fire</h1>
          <p className="text-lg text-red-100">
            Fire is one of the most powerful natural elements.  
            It provides warmth, energy, and is used in daily life — but it can also be destructive.  
            Managing fire wisely means using it as a source of life instead of danger.
          </p>
        </div>

        {/* Circle Image Right Side */}
        <div className="mt-10 md:mt-0 md:ml-12">
          <img
            src="fire.jpg"
            alt="Fire"
            className="w-72 h-72 object-cover rounded-full shadow-2xl border-4 border-yellow-300"
          />
        </div>
      </section>
    </main>
  );
};

export default FirePage;
