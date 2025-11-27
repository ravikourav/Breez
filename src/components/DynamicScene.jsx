function DynamicScene({ weather, time }) {
  function getTimeOfDay() {
    const hour = new Date(time).getHours(); // 0–23

    if (hour >= 5 && hour < 12) return "morning";
    if (hour >= 12 && hour < 17) return "afternoon";
    if (hour >= 17 && hour < 20) return "evening";
    return "night";
  }

  const sceneStyles = {
    morning: {
      clear: "bg-gradient-to-b from-orange-300 to-blue-300",
      cloud: "bg-gradient-to-b from-gray-200 to-blue-200",
      rain: "bg-gradient-to-b from-gray-500 to-gray-700",
      snow: "bg-gradient-to-b from-white to-blue-100",
      fog: "bg-gradient-to-b from-gray-300 to-gray-400",
      storm: "bg-gradient-to-b from-purple-400 to-gray-700",
    },
    afternoon: {
      clear: "bg-gradient-to-b from-blue-300 to-blue-500",
      cloud: "bg-gradient-to-b from-gray-200 to-gray-400",
      rain: "bg-gradient-to-b from-gray-600 to-gray-800",
      snow: "bg-gradient-to-b from-white to-blue-200",
      fog: "bg-gradient-to-b from-gray-300 to-gray-500",
      storm: "bg-gradient-to-b from-gray-700 to-gray-900",
    },
    evening: {
      clear: "bg-gradient-to-b from-purple-400 to-orange-300",
      cloud: "bg-gradient-to-b from-purple-300 to-gray-500",
      rain: "bg-gradient-to-b from-gray-700 to-black",
      snow: "bg-gradient-to-b from-gray-200 to-gray-400",
      fog: "bg-gradient-to-b from-gray-400 to-gray-600",
      storm: "bg-gradient-to-b from-indigo-800 to-black",
    },
    night: {
      clear: "bg-gradient-to-b from-black to-blue-900",
      cloud: "bg-gradient-to-b from-gray-800 to-black",
      rain: "bg-gradient-to-b from-gray-900 to-black",
      snow: "bg-gradient-to-b from-gray-500 to-black",
      fog: "bg-gradient-to-b from-gray-700 to-black",
      storm: "bg-gradient-to-b from-black to-purple-900",
    },
  };

  const styleClass = sceneStyles[getTimeOfDay()][weather];

  return (
    <div
      className={`absolute inset-0 -z-10 flex items-center justify-center cursor-pointer ${styleClass}`}
    ></div>
  );
}

export default DynamicScene;
