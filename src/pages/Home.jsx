import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import { MapPinIcon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";

function Home() {
  const [city, setCity] = useState(""); // Example state variable
  const [geoLocation, setGeoLocation] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getGeolocation = async () => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${
          city ? city.toLowerCase() : "delhi"
        }&count=1`
      );
      const data = await res.json();
      setGeoLocation(data.results[0]);
      return data.results[0];
    } catch (error) {
      console.error("Error fetching geolocation data:", error);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const geo = await getGeolocation();
      console.log();
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}&current_weather=true`
      );
      const data = await res.json();
      setData(data);
      console.log("Weather Data : ", data);
    } catch (error) {
      console.error("Error in handleSearch:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setInterval(() => handleSearch(), 10000);
  }, []);

  const weatherInfo = {
    0: {
      title: "Clear Sky",
      sub: "Sunny & Bright",
      desc: "Clear skies with plenty of sunshine. Calm winds and comfortable temperature.",
      gradientDay: "from-yellow-300 to-sky-400",
      gradientNight: "from-gray-800 to-indigo-900",
    },
    1: {
      title: "Mainly Clear",
      sub: "Bright & Comfortable",
      desc: "Mostly sunny with minimal cloud coverage. Pleasant outdoor conditions.",
      gradientDay: "from-yellow-200 to-sky-300",
      gradientNight: "from-gray-700 to-indigo-900",
    },
    2: {
      title: "Partly Cloudy",
      sub: "Clouds Moving In",
      desc: "A mix of sun and clouds throughout the day. Mild and breezy.",
      gradientDay: "from-sky-300 to-sky-500",
      gradientNight: "from-gray-700 to-gray-900",
    },
    3: {
      title: "Overcast",
      sub: "Cloudy Skies",
      desc: "Thick cloud coverage all day with cooler temperatures.",
      gradientDay: "from-gray-400 to-gray-600",
      gradientNight: "from-gray-700 to-gray-900",
    },
    45: {
      title: "Foggy",
      sub: "Low Visibility",
      desc: "Dense fog reducing visibility. Drive carefully.",
      gradientDay: "from-gray-200 to-gray-400",
      gradientNight: "from-gray-700 to-gray-900",
    },
    48: {
      title: "Rime Fog",
      sub: "Freezing Fog",
      desc: "Fog with small ice crystals forming on surfaces.",
      gradientDay: "from-gray-200 to-gray-400",
      gradientNight: "from-gray-700 to-gray-900",
    },
    51: {
      title: "Light Drizzle",
      sub: "Slight Wetness",
      desc: "Light, misty drizzle with overcast skies.",
      gradientDay: "from-gray-300 to-gray-500",
      gradientNight: "from-gray-700 to-gray-900",
    },
    53: {
      title: "Moderate Drizzle",
      sub: "Steady Drizzle",
      desc: "Consistent drizzle throughout the day. Consider carrying an umbrella.",
      gradientDay: "from-gray-300 to-gray-500",
      gradientNight: "from-gray-700 to-gray-900",
    },
    55: {
      title: "Dense Drizzle",
      sub: "Wet & Gray",
      desc: "Heavy drizzle likely to continue. Roads may be slippery.",
      gradientDay: "from-gray-300 to-gray-500",
      gradientNight: "from-gray-700 to-gray-900",
    },
    61: {
      title: "Light Rain",
      sub: "Gentle Showers",
      desc: "Occasional light rain showers expected throughout the day.",
      gradientDay: "from-blue-400 to-blue-600",
      gradientNight: "from-blue-900 to-blue-700",
    },
    63: {
      title: "Moderate Rain",
      sub: "Rainfall Continuing",
      desc: "Steady and moderate rain. Carry an umbrella.",
      gradientDay: "from-blue-400 to-blue-600",
      gradientNight: "from-blue-900 to-blue-700",
    },
    65: {
      title: "Heavy Rain",
      sub: "With Heavy Rain",
      desc: "Heavy rainfall likely. Possible water accumulation in some areas.",
      gradientDay: "from-blue-400 to-blue-600",
      gradientNight: "from-blue-900 to-blue-700",
    },
    66: {
      title: "Freezing Rain",
      sub: "Cold & Slippery",
      desc: "Rain freezing on contact with surfaces. Hazardous roads.",
      gradientDay: "from-cyan-300 to-blue-500",
      gradientNight: "from-gray-800 to-blue-900",
    },
    67: {
      title: "Heavy Freezing Rain",
      sub: "Icy Conditions",
      desc: "Severe freezing rain. Avoid travel if possible.",
      gradientDay: "from-cyan-300 to-blue-500",
      gradientNight: "from-gray-800 to-blue-900",
    },
    71: {
      title: "Light Snow",
      sub: "Gentle Flurries",
      desc: "Light snow showers with minimal accumulation.",
      gradientDay: "from-gray-100 to-gray-300",
      gradientNight: "from-gray-700 to-gray-900",
    },
    73: {
      title: "Moderate Snow",
      sub: "Snowfall Increasing",
      desc: "Moderate snow throughout the day. Roads may get slippery.",
      gradientDay: "from-gray-100 to-gray-300",
      gradientNight: "from-gray-700 to-gray-900",
    },
    75: {
      title: "Heavy Snow",
      sub: "Snowstorm Conditions",
      desc: "Heavy snowfall and cold conditions. Travel delays likely.",
      gradientDay: "from-gray-100 to-gray-300",
      gradientNight: "from-gray-700 to-gray-900",
    },
    77: {
      title: "Snow Grains",
      sub: "Light Frozen Drizzle",
      desc: "Small ice pellets falling lightly.",
      gradientDay: "from-gray-100 to-gray-300",
      gradientNight: "from-gray-700 to-gray-900",
    },
    80: {
      title: "Rain Showers",
      sub: "Scattered Showers",
      desc: "Intermittent rain showers expected.",
      gradientDay: "from-blue-400 to-blue-600",
      gradientNight: "from-blue-900 to-blue-700",
    },
    81: {
      title: "Heavy Showers",
      sub: "Strong Rain Bursts",
      desc: "Strong rain bursts occurring periodically.",
      gradientDay: "from-blue-400 to-blue-600",
      gradientNight: "from-blue-900 to-blue-700",
    },
    82: {
      title: "Violent Rain Showers",
      sub: "Intense Rain",
      desc: "Very heavy rainfall. Stay indoors if possible.",
      gradientDay: "from-blue-400 to-blue-600",
      gradientNight: "from-blue-900 to-blue-700",
    },
    85: {
      title: "Snow Showers",
      sub: "Cold & Breezy",
      desc: "Snow showers with chilly winds.",
      gradientDay: "from-gray-100 to-gray-300",
      gradientNight: "from-gray-700 to-gray-900",
    },
    86: {
      title: "Heavy Snow Showers",
      sub: "Blizzard-like Bursts",
      desc: "Heavy snow showers reducing visibility.",
      gradientDay: "from-gray-100 to-gray-300",
      gradientNight: "from-gray-700 to-gray-900",
    },
    95: {
      title: "Thunderstorm",
      sub: "Lightning Expected",
      desc: "Thunderstorms likely with occasional lightning.",
      gradientDay: "from-gray-500 to-gray-700",
      gradientNight: "from-gray-900 to-black",
    },
    96: {
      title: "Thunderstorm w/ Hail",
      sub: "Stormy & Cold",
      desc: "Thunderstorms with hail. Risk of property damage.",
      gradientDay: "from-gray-600 to-gray-800",
      gradientNight: "from-gray-900 to-black",
    },
    99: {
      title: "Severe Thunderstorm",
      sub: "Extreme Storm",
      desc: "Very strong thunderstorms. Stay indoors.",
      gradientDay: "from-gray-600 to-gray-800",
      gradientNight: "from-gray-900 to-black",
    },
  };

  const info = weatherInfo[data?.current_weather.weatherCode] || weatherInfo[0];

  return loading ? (
    <Loading />
  ) : (
    <div
      className={`w-screen h-screen items-center bg-gradient-to-br ${
        data?.current_weather.is_day ? info.gradientDay : info.gradientNight
      } flex flex-col text-white p-6 relative overflow-hidden`}
    >
      {/* Background Rain/Glass Effect */}
      <div className="absolute inset-0 bg-cover bg-center opacity-20" />

      {/* Header */}
      <div className="relative z-10 w-full flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl text-white">Breez</h1>

        <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-2xl">
          <input
            type="text"
            placeholder="Search city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="px-3 py-1 rounded-2xl bg-white/20 backdrop-blur-md outline-none
                 placeholder-white text-white"
          />
          <button
            onClick={handleSearch}
            className="p-2 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition"
          >
            <MagnifyingGlassIcon className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl z-10 max-w-max">
        <MapPinIcon className="h-6 w-6 text-white" />
        <div>
          <h2 className="text-xl font-semibold text-white">
            {geoLocation?.name}
          </h2>
          <p className="text-sm opacity-80 text-white">
            {geoLocation?.latitude}, {geoLocation?.longitude}
          </p>
        </div>
      </div>

      <div className="relative w-full z-10 flex justify-between items-center mt-10 px-10">
        {/* Left Section */}
        <div>
          <h1 className="text-6xl font-semibold ">{info.title}</h1>
          <h2 className="text-3xl mt-2 opacity-90">{info.sub}</h2>
          <p className="text-sm mt-4 opacity-80 max-w-sm">{info.desc}</p>
        </div>

        {/* Right Section */}
        <div className="text-right">
          <p className="text-7xl font-light">
            {data?.current_weather.temperature}°
          </p>
          <p className="mt-2 opacity-80">
            Wind: {data?.current_weather.windspeed}{" "}
            {data?.current_weather_units.windspeed}
          </p>
          <p className="opacity-80">
            Direction: {data?.current_weather.winddirection}{" "}
            {data?.current_weather_units.winddirection}
          </p>
          <p className="opacity-80">Elevation : {data?.elevation}</p>
        </div>
      </div>
    </div>
  );
}
export default Home;
