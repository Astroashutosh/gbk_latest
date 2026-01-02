// import Sidebar from "./Sidebar";
// import Topbar from "./Topbar";
// import { useState } from "react";
// import { Outlet, Navigate } from "react-router"

// export default function MainLayout({ children }) {
//     const [collapsed, setCollapsed] = useState(false);
//     const [isMobileOpen, setIsMobileOpen] = useState(false);
//     const token = localStorage.getItem("token");

//     if (!token) {
//         return <Navigate to="/" replace />;
//     }

//     // return children;

//     return (
//         <>
//             <div className="flex">

//                 <Sidebar
//                     onCollapse={setCollapsed}
//                     isMobileOpen={isMobileOpen}
//                     setIsMobileOpen={setIsMobileOpen}
//                 />

//                 <div
//                     className="flex flex-col w-full transition-all duration-300"
//                     style={{
//                         marginLeft: window.innerWidth < 768 ? "0" : collapsed ? "5rem" : "18rem",
//                     }}
//                 >
//                     <Topbar setIsMobileOpen={setIsMobileOpen} />
//                     <Outlet />

//                     {/* <div className="p-6 bg-[#F4F4F4] min-h-screen">{children}</div> */}
//                 </div>


//             </div>

//         </>
//     );
// }


import { useState, useEffect } from "react";
import { Outlet, Navigate } from "react-router";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import useAuthStore from "../../../store/authStore";
import Footer from "./Footer";

export default function MainLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
    const { isAuthenticated } = useAuthStore()

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (

        // !isAuthenticated ? (
        <div className="flex min-h-screen">
            <Sidebar
                onCollapse={setCollapsed}
                isMobileOpen={isMobileOpen}
                setIsMobileOpen={setIsMobileOpen}
            />

            <div
                className="flex flex-col w-full transition-all duration-300"
                style={{
                    marginLeft: isMobile ? 0 : collapsed ? "5rem" : "18rem",
                }}
            >
                <Topbar setIsMobileOpen={setIsMobileOpen} />
                <main className="flex-1 bg-[#F4F4F4] p-6">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </div>
        // ) : <Navigate to="/login" replace />
    );
}
