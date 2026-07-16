"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
// import { use } from "react";


function Layout({ children }: { children: React.ReactNode }) {
  
    const pathname = usePathname()

  return (
    <>
        <div>

            <div className="grid grid-cols-[20vw_1fr] bg-[#EEF2FC] h-screen">
                <ul className="flex p-7 gap-7 flex-col pt-15">
                    <li><Link className={pathname === "/dashboard" ? "bg-[#9C29B2] text-bold px-15 rounded text-white py-3": "hover:bg-white text-bold px-15 rounded py-3" } href="/dashboard">Dashboard</Link></li>
                    <li><Link className={pathname === "/dashboard/todo" ? "bg-[#9C29B2] text-bold px-15 rounded text-white py-3": "hover:bg-white text-bold px-15 rounded py-3" } href="/dashboard/todo">To Do</Link></li>
                    <li><Link className={pathname === "/dashboard/inprogress" ? "bg-[#9C29B2] text-bold px-15 rounded text-white py-3": "hover:bg-white text-bold px-15 rounded py-3" } href="/dashboard/inprogress">In Progress</Link></li>
                    <li><Link className={pathname === "/dashboard/done" ? "bg-[#9C29B2] text-bold px-15 rounded text-white py-3": "hover:bg-white text-bold px-15 rounded py-3"} href="/dashboard/done">Done</Link></li>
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
