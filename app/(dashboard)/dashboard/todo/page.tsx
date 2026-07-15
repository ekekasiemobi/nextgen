import Card from "@/app/components/card" 

function page() {
  return (
    <>
        <div className='bg-white w-full h-screen p-15'>

            <h1 className="text-3xl font-bold">Welcome Kassie; to your todo task</h1>
            
            <div  className='grid grid-cols-4 gap-5 mt-10'>

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.  content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />

                <Card task="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. content here" icon1="/image 5.png" icon2="/image 5.png" profile="/image 5.png" />
            </div>

            
        </div>
        
    </>
  )
}

export default page