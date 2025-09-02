export default function BelajarTailwindPage() {
  return (

    <>
    <div className="flex  bg-blue-500 space-x-5"> 
      <div className="flex justify-center items-center bg-red-500 h-20 w-20">
        Item 1
      </div>
      <div className="flex justify-center items-center bg-red-500 h-20 w-20">
        Item 2
      </div>
         <div className="flex justify-center items-center bg-red-500 h-20 w-20">
        Item 3
      </div>
    </div>
      Pembatas
     <div className="flex flex-col py-10  bg-blue-500 space-y-5"> 
      <div className="flex justify-center items-center bg-red-500   ">
        Item 4
      </div>
      <div className="flex justify-center items-center bg-red-500 h-20 w-20">
        Item 5
      </div>
         <div className="flex justify-center items-center bg-red-500 h-20 w-20">
        Item 6
      </div>
    </div>

    Pembatas Grid 
    <div className="grid grid-cols-4 gap-10">
        <div className="flex justify-center items-center bg-red-500   ">
        Item 9
      </div>
       <div className="flex justify-center items-center bg-red-500   ">
        Item 10
      </div>
        <div className="flex justify-center items-center bg-red-500   ">
        Item 11
      </div>
        <div className="flex justify-center items-center bg-red-500   ">
        Item 12
      </div>
      <div className="flex justify-center items-center bg-red-500   ">
        Item 13
      </div>
       <div className="flex justify-center items-center bg-red-500   ">
        Item 14
      </div>
        <div className="flex justify-center items-center bg-red-500   ">
        Item 15
      </div>
        <div className="flex justify-center items-center bg-red-500   ">
        Item 16
      </div>

    </div>

    </>
    
  );
}
