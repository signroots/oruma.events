import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "@/router";
import PageLoader from "@/pages/PageLoader";

// Swiper CSS (mirror các import từ Next.js app/layout.tsx)
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const hide = () => setLoading(false);
        if (document.readyState === "complete") {
            const t = window.setTimeout(hide, 300);
            return () => window.clearTimeout(t);
        }
        window.addEventListener("load", hide);
        const fallback = window.setTimeout(hide, 1500);
        return () => {
            window.removeEventListener("load", hide);
            window.clearTimeout(fallback);
        };
    }, []);

    return (
        <>
            {loading && <PageLoader />}
            <RouterProvider router={router} />
        </>
    );
}

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>
);
