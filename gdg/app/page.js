import FloatingCircles from "@/components/FloatingCircles";
import Grid3D from "@/components/GridBackground";
import Image from "next/image";

export default function About() {
  return (
    
    <div>
       <FloatingCircles/>
       <Grid3D />
      
      <div>
        <div>
        <div className="relative flex justify-center items-center mt-10">
          <Image src="/images/google-developers.svg" alt="GDG Logo" width={400} height={100} />
          <h1 className="text-9xl font-bold text-left  ml-20 tracking-wide z-1 text-black">
            GDG <br/>NMIT
          </h1>
        </div>
        <h1 className="text-4xl font-bold text-center mt-10 tracking-wide text-black">
            Think - Develop - Innovate - Solve - Lead
        </h1>
      </div>
      <div className="flex justify-center mt-10 gap-15">
        <button className="px-10 py-4 bg-black text-white text-xl font-bold rounded-lg hover:bg-gray-500 transition">
          Join Us
        </button> 
        <button className="px-10 py-4 bg-black text-white text-xl font-bold rounded-lg hover:bg-gray-500 transition">
          Explore
        </button>
        </div>
      </div>
     
      
    </div>
  );
}