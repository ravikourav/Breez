function Loading() {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 text-white">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>
        {/* Loading text */}
        <p className="text-lg font-semibold">Loading</p>
      </div>
    </div>
  );
}

export default Loading;
