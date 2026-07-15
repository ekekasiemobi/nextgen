import Image from "next/image"
import { cardProps } from "./types"

function Card(props: cardProps) {
  const Icon1 = props.icon1
   const Icon2 = props.icon2
  return (
    <>
        <div className="bg-[#9C29B2] p-4 rounded-lg flex gap-3 flex-col">
            <div className="flex justify-between items-center">
                <Image className="rounded-full h-9 w-9" src={props.profile} alt="User profile" width={48} height={48}/>

                <div className="flex gap-7">
                    <Icon1 className="text-white" size={20}/>
                    <Icon2 className="text-white" size={20}/>
                </div>
            </div>

            <div>
                <p className="text-white">{props.task}</p>
            </div>
        </div>
    </>
  )
}

export default Card