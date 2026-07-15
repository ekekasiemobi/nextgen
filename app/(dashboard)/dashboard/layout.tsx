
import Link from "next/link";
// import "./globals.css";


function Layout({ children }: { children: React.ReactNode }) {
  
  return (
    <>
        <div>

            <div className="grid grid-cols-[20vw_1fr] bg-[#FFFFFD]0 h-screen">
                <ul className="flex p-7 gap-5 flex-col pt-10">
                    <li><Link href="/dashboard">Dashboard</Link></li>
                    <li><Link href="/dashboard/todo">To Do</Link></li>
                    <li><Link href="/dashboard/inprogress">In Progress</Link></li>
                    <li><Link href="/dashboard/done">Done</Link></li>
                </ul>



                <div className="bg-white">
                    <div>{children}</div>
                </div>
                
            </div>

            

            

        </div>
        
    </>
  );
}

export default Layout;
