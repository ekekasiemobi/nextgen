import Image from "next/image";
import "../globals.css"
import Card from "./components/card";


export default function Home() {
  return (
    <>
      
      <div className="hero-image h-screen relative">
          <Image className="w-full mt-[-13]" src="/Group 1.png" width={1000} height={40} alt="" />

          <div  className="flex justify-between items-center w-[80vw] mx-auto gap-9">

            <div className="w-[50vw] flex flex-col gap-3">
              <h1 className="text-4xl font-bold">Welcome to Kiddy Rainbow Slime CO.</h1>
              <p className="text-[#9C29B2] ">Formulate innovative web-readiness and installed base ideas. Distinctively integrate high-payoff paradigms without next generation systems disseminate holistic e-services through customer directed expertise.</p>  
            </div> 

            <div className="grid grid-cols-2 w-[50vw] gap-5">
              
              <Image src="/image 5.png" alt="" width={900} height={20}/>
              <Image src="/image 6.png" alt="" width={900} height={20}/>
              <Image src="/image 7 (1).png" alt="" width={900} height={20}/>
              <Image src="/image 3.png" alt="" width={900} height={20}/>
            </div>  

          </div>         
      </div>
      
      <div className="bg-white ">
        <div className="w h-[400]">
            {/* <h1>Providing Good Qualities For Your Loving Kids</h1>
            <Card icon="/image1.jpg" title="hero" description="hell" /> */}
            
        </div>
      </div>

      <div className="bg-[#9C29B2] ">
        <div className="h-[600] relative">
          <Image className="w-full absolute mt-[-50]" src="/Group 33.png" alt="" width={1000} height={50}/>
        </div>
  
      </div>

      <div className="bg-[white] ">
        <div className="h-[400] relative">
          <Image className="w-full absolute mt-[-50]" src="/Group 33.png" alt="" width={1000} height={50}/>
        </div>
      </div>
      
      
       
    </>
  );
}
