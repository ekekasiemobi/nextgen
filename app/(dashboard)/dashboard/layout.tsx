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
                <ul className="flex p-7 gap-5 flex-col pt-10">
                    <li><Link className={pathname === "/dashboard" ? "bg-[#9C29B2] text-bold": "bg-grey-700 "} href="/dashboard">Dashboard</Link></li>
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
