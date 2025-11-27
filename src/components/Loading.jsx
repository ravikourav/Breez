function Loading() {
  // Time-based default
  let hour = new Date().getHours();

  const getBgByHour = () => {
    if (hour >= 5 && hour < 12) {
      return 0; // Morning
    } else if (hour >= 12 && hour < 17) {
      return 1; // Afternoon
    } else if (hour >= 17 && hour < 20) {
      return 2; // Evening
    } else {
      return 3; // Night
    }
  };

  const style = [
    "bg-gradient-to-b from-orange-300 to-blue-300", // Morning
    "bg-gradient-to-b from-blue-300 to-blue-500", // Afternoon
    "bg-gradient-to-b from-purple-400 to-orange-300", // Evening
    "bg-gradient-to-b from-black to-blue-900", // Night
  ];

  return (
    <div
      className={`w-screen h-screen flex items-center justify-center ${
        style[getBgByHour()]
      } text-white`}
    >
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>

        <p className="text-lg font-semibold">Loading...</p>
      </div>
    </div>
  );
}

export default Loading;
