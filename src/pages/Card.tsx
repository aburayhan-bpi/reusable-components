import {
  TbCircleNumber1Filled,
  TbCircleNumber2Filled,
  TbCircleNumber3Filled,
} from "react-icons/tb";

const Card = () => {
  const avatarData = [
    {
      id: 1,
      image: "/card/avatar1.png",
    },
    {
      id: 2,
      image: "/card/avatar2.png",
    },
    {
      id: 3,
      image: "/card/avatar3.png",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto grid gap-20 grid-cols-1 lg:grid-cols-2 my-20 px-4">
      {/* Left side */}
      <div>
        <h2 className="text-center md:text-left text-2xl md:text-4xl font-bold mb-4">
          Embark On Unforgettable Journeys With Out Premium Travel Services
        </h2>
        <p className="text-center md:text-left text-gray-700 mb-6">
          Picture-perfect getaways are just a click away. Find your slice of
          paradise, whether it's a tropical island, a charming city, or an
          enchanting countryside retreat.
        </p>
        <div className="grid grid-cols-2 gap-6">
          {/* 1 */}
          <div>
            <div className="flex items-center gap-2 mb-1 font-semibold">
              <TbCircleNumber1Filled className="text-[#35AFF4] size-6" />
              <span>Best Choice</span>
            </div>
            <p className="ml-8 max-w-50 text-[#909090]">
              We always prioritize our customer comfort and satisfaction. That's
              why we only accept the best hotel and destination
            </p>
          </div>
          {/* 2 */}
          <div>
            <div className="flex items-center gap-2 mb-1 font-semibold">
              <TbCircleNumber2Filled className="text-[#35AFF4] size-6" />
              <span>Best Choice</span>
            </div>
            <p className="ml-8 max-w-50 text-[#909090]">
              We always prioritize our customer comfort and satisfaction. That's
              why we only accept the best hotel and destination
            </p>
          </div>
          {/* 3 */}
          <div>
            <div className="flex items-center gap-2 mb-1 font-semibold">
              <TbCircleNumber3Filled className="text-[#35AFF4] size-6" />
              <span>Best Choice</span>
            </div>
            <p className="ml-8 max-w-50 text-[#909090]">
              We always prioritize our customer comfort and satisfaction. That's
              why we only accept the best hotel and destination
            </p>
          </div>
        </div>
      </div>
      {/* Right side */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Full width card on mobile, full width on desktop */}
        <div className="relative col-span-1 md:col-span-12">
          <img
            src="/card/cardImg1.png"
            alt="Main card"
            className="w-full h-auto object-cover rounded-lg"
          />
          {/* avatar section */}
          <div className="absolute top-16 lg:-left-16 bg-white shadow-2xl rounded-lg p-4">
            <div className="">
              {avatarData.map((avatar) => (
                <img
                  key={avatar.id}
                  src={avatar.image}
                  alt={`Avatar ${avatar.id}`}
                  className="inline-block w-10 h-10 rounded-full border-2 border-white -ml-2"
                />
              ))}
            </div>
            <div className="mt-2 text-left font-semibold text-lg ">
              <span className="text-[#35AFF4]">10K+ </span>
              <span>Satisfied Customers</span>
            </div>
          </div>
        </div>

        {/* Half width cards - stack on mobile, side by side on desktop */}
        <div className="col-span-1 md:col-span-6">
          <img
            src="/card/cardImg2.png"
            alt="Secondary card 1"
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>

        <div className="col-span-1 md:col-span-6">
          <img
            src="/card/cardImg3.png"
            alt="Secondary card 2"
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
