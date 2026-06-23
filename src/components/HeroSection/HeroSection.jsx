// HeroSection.jsx
// import React, { useState } from "react";
// import HeroHeading from "../../components/HeroSection/HeroHeading";
// import SearchTabs from "../../components/HeroSection/SearchTabs";
// import Search from "../../components/HeroSection/Search";

// const HeroSection = () => {
//   const [activeTab, setActiveTab] = useState("buy");

//   return (
//     <section className="bg-[url('/home image.jpg')] bg-cover bg-center text-white py-16">
//       <div className="container mx-auto px-6 text-center space-y-8">
        
//         {/* Heading */}
//         <HeroHeading />

//         {/* Tabs */}
//         <SearchTabs activeTab={activeTab} onTabChange={setActiveTab} />

//         {/* Search Bar */}
//         <Search activeTab={activeTab} />

//       </div>
//     </section>
//   );
// };

// export default HeroSection;

import React, { useState } from "react";
import HeroHeading from "../../components/HeroSection/HeroHeading";
import SearchTabs from "../../components/HeroSection/SearchTabs";
import Search from "../../components/HeroSection/Search";
import SearchButtons from "./searchButtons";
const HeroSection = () => {
  

  return (
    <section
      className="relative w-full h-[650px] flex items-center justify-center bg-cover bg-center text-white overflow-hidden"
      style={{ backgroundImage: "url('/home image.jpg')" }}
    >
      {/* Enhanced dark overlay for better contrast with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/40 to-black/50"></div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center space-y-12 animate-fadeIn">
        {/* Heading */}
        <HeroHeading />

        {/* Tabs */}
        <SearchTabs />

        {/* Search Box */}
        <Search />

        {/* Promo Bar */}
        <SearchButtons />
      </div>
    </section>
  );
};

export default HeroSection;
