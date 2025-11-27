import { useEffect, useState } from "react";

//Components
import Loading from "../components/Loading";
import { weatherInfo } from "../utils/constent";

//Icons
import { MapPinIcon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import Header from "../components/Header";
import DynamicScene from "../components/DynamicScene";

function Home() {
  const [geoLocation, setGeoLocation] = useState(null);
  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(false);

  const getGeolocation = async (city) => {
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

  const handleSearch = async (city) => {
    setLoading(true);
    try {
      const geo = await getGeolocation(city);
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
    handleSearch();
  }, []);

  if (!data || loading) return <Loading />;

  const info = weatherInfo[data?.current_weather.weatherCode] || weatherInfo[0];

  return (
    <>
      <Header search={handleSearch} />
      {/* Body */}
      <div
        className={`w-screen h-screen pt-[85px] items-center flex flex-col text-white relative overflow-hidden`}
      >
        {/* Background Rain/Glass Effect */}
        <DynamicScene weather={info.type} />
        <div className="flex flex-col justify-evenly h-full w-full">
          <div className="px-10">
            <h1 className="text-6xl font-semibold ">{info.title}</h1>
            <h2 className="text-3xl mt-2 opacity-90">{info.sub}</h2>
            <p className="text-sm mt-4 opacity-80 max-w-sm">{info.desc}</p>
          </div>
          <div className="w-full flex flex-col justify-end text-right px-10">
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
          <div className="flex items-center ml-10 gap-3 bg-white/10 backdrop-blur-md px-4 py-2 corner-squircle rounded-[120px] z-10 max-w-max">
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
        </div>
      </div>
    </>
  );
}
export default Home;
