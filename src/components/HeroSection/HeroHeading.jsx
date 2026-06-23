const HeroHeading = () => {
  return (
    <div className="text-white">
      {/* Wrapper */}
      <div className="relative max-w-[1200px] mx-auto flex items-center justify-between">
        {/* Left Content */}
        <div className="flex-1 pr-1 animate-slideInLeft">
          <h1 className="font-bold text-5xl md:text-6xl mb-4 leading-tight drop-shadow-lg">
            Trusted place to find a home
          </h1>
          <p className="text-gray-200 text-lg md:text-xl font-light drop-shadow-md">
            <span className="font-bold text-white">9K+</span> listings added daily and <span className="font-bold text-white">64K+</span> total verified
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroHeading;


