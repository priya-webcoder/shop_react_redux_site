const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100/50 backdrop-blur-sm">
      <div className="relative">
        {/* Outer spinner */}
        <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-spin">
          {/* Inner spinner */}
          <div className="w-20 h-20 border-4 border-blue-500 rounded-full animate-spin absolute top-0 left-0 border-t-transparent"></div>
        </div>
        {/* Loading text */}
        <span className="block text-center mt-4 text-gray-600 font-semibold">
          Loading...
        </span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
