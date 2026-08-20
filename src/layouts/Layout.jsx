import { Outlet, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Navbar from "../components/Navbar";
import Rightmenu from "../components/Rightmenu";
import Leftmenu from "../components/Leftmenu";

export default function Layout() {
    const location = useLocation();

    return (
        <>
            <Navbar />
            <div className="max-w-[90%] mx-auto">
                <div className="flex gap-6">
                    <Leftmenu />
                    <main>
                        <Outlet />
                    </main>

                    {location.pathname === "/" ? <Rightmenu /> : ""}
                </div>
            </div>
            <ToastContainer />
        </>
    );
}