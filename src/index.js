import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Home from "./componets/Pages/Home";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

const About = lazy(() => import("./componets/Pages/About"));
const Blogs = lazy(() => import("./componets/Pages/Blogs"));
const ReadBlog = lazy(() => import("./componets/Pages/ReadBlog"));
const Project = lazy(() => import("./componets/Pages/Project"));
const ReadProject = lazy(() => import("./componets/Pages/ReadProject"));
const Resume = lazy(() => import("./componets/Pages/Resume"));
const Experience = lazy(() => import("./componets/Pages/Experience"));
const Contact = lazy(() => import("./componets/Pages/Contact"));
const Arcade = lazy(() => import("./componets/Pages/Arcade"));
const NotFound404 = lazy(() => import("./componets/Pages/NotFound404"));

const root = ReactDOM.createRoot(document.getElementById("root"));

export const ApiBaseURL =
  process.env.REACT_APP_API_URL || "http://localhost:8000/";
export const MediaUrl =
  process.env.REACT_APP_MEDIA_URL || "http://localhost:8000/DataBase/";

function RouteFallback() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center">
      <div className="flex gap-1.5 items-center" aria-label="Loading page">
        <span
          className="w-2 h-2 rounded-full bg-[#9676ce] animate-bounce"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="w-2 h-2 rounded-full bg-[#9676ce] animate-bounce"
          style={{ animationDelay: "150ms" }}
        />
        <span
          className="w-2 h-2 rounded-full bg-[#9676ce] animate-bounce"
          style={{ animationDelay: "300ms" }}
        />
      </div>
    </div>
  );
}

const withSuspense = (element) => (
  <Suspense fallback={<RouteFallback />}>{element}</Suspense>
);

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home />} />
      <Route path="blog" element={withSuspense(<Blogs />)} />
      <Route path="blog/:slug" element={withSuspense(<ReadBlog />)} />
      <Route path="about" element={withSuspense(<About />)} />
      <Route path="contact" element={withSuspense(<Contact />)} />
      <Route path="project" element={withSuspense(<Project />)} />
      <Route path="project/:slug" element={withSuspense(<ReadProject />)} />
      <Route path="resume" element={withSuspense(<Resume />)} />
      <Route path="experience" element={withSuspense(<Experience />)} />
      <Route path="arcade" element={withSuspense(<Arcade />)} />
      <Route path="*" element={withSuspense(<NotFound404 />)} />
    </Route>
  )
);

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

reportWebVitals();
