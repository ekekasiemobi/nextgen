
import Card from "@/app/components/card" 

function page() {
  return (
    <>
        <div className='bg-white w-full h-screen p-15'>

            <h1 className="text-3xl font-bold">Welcome Kassie; to your task in progress</h1>
            
            <div  className='grid grid-cols-3 gap-5 mt-10'>

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                
            </div>

            
        </div>
        
    </>
  )
}

export default page