import React, { useState } from "react";

import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";

function Header({ search }) {
  const [city, setCity] = useState("");

  return (
    <div className="absolute top-0 z-10 w-full h-[85px] flex justify-between items-center px-10">
      <h1 className="text-2xl font-mono text-white opacity-75">Breez</h1>

      <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 corner-squircle rounded-[120px]">
        <input
          type="text"
          placeholder="Search city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-3 py-1 corner-squircle rounded-[120px] bg-white/20 backdrop-blur-md outline-none
                 placeholder-white text-white"
        />
        <button
          onClick={() => search(city)}
          className="p-2 corner-squircle rounded-[120px] bg-white/20 backdrop-blur-md hover:bg-white/30 transition"
        >
          <MagnifyingGlassIcon className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}

export default Header;
