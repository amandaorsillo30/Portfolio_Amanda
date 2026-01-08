import { Button } from "@/components/ui/button";
import { NavLink } from "react-router";

export const Home = () => {
  return (
   <div className="relative h-screen w-full overflow-hidden bg-linear-to-b from-[rgb(188,143,143)] to-[rgb(86,14,14)] text-white font-sans">

   <header>
     <div className="fondo-inicio absolute inset-0 opacity-20"></div>
     <div className="absolute inset-5 bg-black/40 backdrop-blur-sm"></div>
   </header>

   <div className="relative z-10 flex flex-col h-full items-center justify-center text-center px-6">

   <h1 className="text-6xl md:text-8xl font-extralight tracking-wide drop-shadow-xl animate-fadeIn">
    AMANDA ORSILLO
   </h1>

   <p className="mt-4 text-2xl md:text-4xl font-bold opacity-90 animate-fadeIn animation-delay-200">
    Portfolio
   </p>

  <div className="flex gap-6 mt-12 animate-fadeIn animation-delay-500">
     <Button className="px-6 py-3 text-lg rounded-2xl bg-[rgb(188,143,143)] hover:bg-[rgba(173,128,128,0.9)] transition-all shadow-lg backdrop-blur-sm">
      <NavLink
       to="/proyectos">
       Ver proyectos
     </NavLink>
     </Button>

     <Button className="px-6 py-3 text-lg rounded-2xl bg-white/10 hover:bg-white/20 transition-all shadow-lg backdrop-blur-sm">
      <NavLink
       to="/sobre mí">
       Sobre mí
     </NavLink>
     </Button>

     <Button className="px-6 py-3 text-lg rounded-2xl bg-white/10 hover:bg-white/20 transition-all shadow-lg backdrop-blur-sm">
      <NavLink
       to="/contacto">
       Contacto
     </NavLink>
     </Button>

  </div>
 </div>
</div>
)
}