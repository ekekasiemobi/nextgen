import Card from "@/app/components/card" 
import { MdOutlineEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

function page() {
  return (
    <>
        <div className='bg-white w-full h-screen p-15'>

            <h1 className="text-3xl font-bold">Welcome Kassie; to your completed task</h1>
            
            <div  className='grid grid-cols-4 gap-5 mt-10'>

              <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout" icon1={MdOutlineEdit} icon2={MdDelete} profile="/image7.jpeg" />

              <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."icon1={MdOutlineEdit} icon2={MdDelete} profile="/image8.jpeg" />


              <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout." icon1={MdOutlineEdit} icon2={MdDelete} profile="/image1.jpeg" />


              <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."icon1={MdOutlineEdit} icon2={MdDelete} profile="/image2.jpeg" />


              <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its" icon1={MdOutlineEdit} icon2={MdDelete} profile="/image3.jpeg" />


              <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout" icon1={MdOutlineEdit} icon2={MdDelete} profile="/image4.jpeg" />


              <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout." icon1={MdOutlineEdit} icon2={MdDelete} profile="/image5.jpeg" />
            </div>

            
        </div>
        
    </>
  )
}

export default page