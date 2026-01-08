import "./estilo.css";
import { NavLink } from "react-router";
import { HouseHeart, MoveRight } from "lucide-react";

export const Proyectos = () => {
  return (
   <div className="relative h-screen w-full overflow-hidden bg-linear-to-b from-[rgb(188,143,143)] to-[rgb(86,14,14)] text-black font-sans">

    <div>
      <div className="extra-nav flex flex-col sm:flex-row justify-between px-3">

        <NavLink to="/">
          <HouseHeart className="icon-home" />
        </NavLink>

        <NavLink to="/proyectos/siete">
          <MoveRight className="icon-arrow" />
        </NavLink>

        </div>
      </div>

        <header>
          <div className="fondo-inicio absolute inset-0 opacity-20"></div>
          <div className="absolute inset-5 bg-black/40 backdrop-blur-sm"></div>
        </header>

        <header className="titulo">
          <h1>TRABAJOS</h1>
        </header>

</div>
  )
}