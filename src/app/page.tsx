import React from "react";

const CoffeePage: React.FC = () => {
  return (
    <div className="font-sans flex flex-col items-center justify-center min-h-screen p-8 sm:p-20 bg-yellow-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="flex flex-col items-start gap-4 text-left max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Welcome to Coffee Bliss ☕</h1>
        <p className="text-md sm:text-lg text-gray-700 dark:text-gray-300">
          Discover the finest coffee blends from around the world. Brew, sip, and enjoy your perfect cup.
        </p>
      </header>
    </div>
  );
};

export default CoffeePage;
