import { FlaskConical, LockKeyhole, Pill } from "lucide-react";
import { FaCamera } from "react-icons/fa";

const CamAcess = () => {
  return (
    <section className="h-[105vh]  bg-[#F5F7F8]">
      <div className="flex flex-col items-center">
        <div className="relative w-fit mx-auto mt-5">
          {/* Camera Icon */}
          <div className="relative w-[110px] h-[110px] rounded-full
           bg-linear-to-tr from-[#264653]/20 to-[#2A9D8F]/20 flex items-center
            justify-center transform transition-transform duration-300 hover:scale-105">
            <FaCamera className="w-[90px] h-[90px] text-[#264653] p-3" />
          </div>

          {/* Lock Badge */}
          <div className="absolute bottom-0 right-0 bg-[#2A9D8F]
           rounded-full p-1 flex items-center justify-center w-6 h-6 shadow-md">
            <LockKeyhole className="text-white w-4 h-4" />
          </div>
        </div>

        <h2 className="capitalize roboto text-4xl w-[75%] 
        text-center text-[#264653] mt-6">
          To identify Your Medicine, we need camera access
        </h2>

        <p className="capitalize pt-2 text-gray-900 px-5 mt-3 w-[95%]
         text-xl text-center">
          Use your camera to scan pills for instant identification. This helps
          you safely manage your medications.
        </p>
      </div>

      <div className="mt-8 w-full flex flex-col items-center">
        <div className="card flex items-center gap-5 mx-4 my-4 p-4 
        rounded-2xl bg-white shadow-md hover:shadow-xl transition-shadow 
        duration-300 w-[90%]">
          <div className="icon bg-[#E6F3F2] w-[50px] h-[50px] p-2 flex 
          justify-center items-center rounded-2xl">
            <Pill className="text-[#2A9D8F]" />
          </div>
          <p className="capitalize roboto text-lg font-medium">
            Identify Pills Instantly
          </p>
        </div>

        <div className="card flex items-center gap-5 mx-4
         my-4 p-4 rounded-2xl bg-white shadow-md hover:shadow-xl
          transition-shadow duration-300 w-[90%]">
          <div className="icon bg-[#E6F3F2] w-[50px] h-[50px] p-2 
          flex justify-center items-center rounded-2xl">
            <FlaskConical className="text-[#2A9D8F]" />
          </div>
          <p className="capitalize roboto text-lg font-medium">
            Check Drug Interactions
          </p>
        </div>
      </div>

      <p className="capitalize pt-2 text-gray-900/60 px-5 mt-3 w-[95%] text-lg mx-auto text-center">
        All photos and data are processed and stored securely on your device
        only and are never sent to the cloud.
      </p>

      <div className="flex flex-col items-center justify-center mt-10 gap-4">
        <a
          href="#"
          className="capitalize bg-[#2A9D8F] text-white px-8 py-3 
          rounded-full shadow-lg hover:bg-[#238b7a] transition-colors
          duration-200 font-medium text-lg"
        >
          Allow Camera Access
        </a>
        <a
          href="#"
          className="roboto capitalize text-gray-600 
          font-semibold px-8 py-3 rounded-full hover:bg-gray-200
           transition-colors duration-200 text-lg"
        >
          Not Now
        </a>
      </div>
    </section>
  );
};

export default CamAcess;
