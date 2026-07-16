import Image from "next/image"
import { homeCard } from "./type"

function Card(props: homeCard) {

  return (
    <>
        <div className="bg-[#9C29B2] p-4 rounded-lg flex gap-3 flex-col">
            <div className="flex justify-between items-center">
                <Image className="rounded-full h-9 w-9" src={props.icon} alt="User profile" width={48} height={48}/>

                <div className="flex gap-7">
                    <h1>{props.title}</h1>
                </div>
            </div>

            <div>
                <p className="text-white">{props.description}</p>
            </div>
        </div>
    </>
  )
}

export default Card