import { createBrowserRouter } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Blog from "@/pages/Blog";
import BlogSingle from "@/pages/BlogSingle";
import Contact from "@/pages/Contact";
import Event from "@/pages/Event";
import EventSchedule from "@/pages/EventSchedule";
import EventSingle from "@/pages/EventSingle";
import Faq from "@/pages/Faq";
import Index10 from "@/pages/Index10";
import Index2 from "@/pages/Index2";
import Index3 from "@/pages/Index3";
import Index4 from "@/pages/Index4";
import Index5 from "@/pages/Index5";
import Index6 from "@/pages/Index6";
import Index7 from "@/pages/Index7";
import Index8 from "@/pages/Index8";
import Index9 from "@/pages/Index9";
import Memories from "@/pages/Memories";
import PricingPlan from "@/pages/PricingPlan";
import Speakers from "@/pages/Speakers";
import SpeakersSingle from "@/pages/SpeakersSingle";
import Gallery from "@/pages/gallery";
import Booking from "@/pages/booking";
import HealthyLifestyle from "@/pages/healthy-lifestyle-for-expatriates";
import PersonalExcellence from "@/pages/personal-excellence-meaningful-living";
import SmartInvestments from "@/pages/smart-investments";
import FamilyMentalWellbeing from "@/pages/family-and-mental-wellbeing";
import ArtOfParenting from "@/pages/art-of-parenting";
import RefundPolicy from "@/pages/RefundPolicy";
import PrivacyNotice from "@/pages/PrivacyNotice";
import Sponsors from "@/pages/sponsors";

export const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/blog", element: <Blog /> },
    { path: "/blog-single", element: <BlogSingle /> },
    { path: "/contact", element: <Contact /> },
    { path: "/event", element: <Event /> },
    { path: "/event-schedule", element: <EventSchedule /> },
    { path: "/event-single", element: <EventSingle /> },
    { path: "/faq", element: <Faq /> },
    { path: "/index10", element: <Index10 /> },
    { path: "/index2", element: <Index2 /> },
    { path: "/index3", element: <Index3 /> },
    { path: "/index4", element: <Index4 /> },
    { path: "/index5", element: <Index5 /> },
    { path: "/index6", element: <Index6 /> },
    { path: "/index7", element: <Index7 /> },
    { path: "/index8", element: <Index8 /> },
    { path: "/index9", element: <Index9 /> },
    { path: "/memories", element: <Memories /> },
   { path: "/gallery", element: <Gallery /> },
    { path: "/pricing-plan", element: <PricingPlan /> },
     { path: "/booking", element: <Booking /> },
    { path: "/speakers", element: <Speakers /> },
    { path: "/speakers-single", element: <SpeakersSingle /> },
        { path: "/event/healthy-lifestyle-for-expatriates", element: <HealthyLifestyle /> },
        { path: "/event/personal-excellence-meaningful-living", element: <PersonalExcellence /> },
        { path: "/event/smart-investments", element: <SmartInvestments /> },
        { path: "/event/family-and-mental-wellbeing", element: <FamilyMentalWellbeing /> },
        { path: "/event/art-of-parenting", element: <ArtOfParenting /> },
        { path: "/refund-policy", element: <RefundPolicy /> },
        { path: "/privacy-notice", element: <PrivacyNotice /> },
        { path: "/sponsors", element: <Sponsors /> },
    { path: "*", element: <NotFound /> },
]);
