import { MoveLeft } from "lucide-react"
import { NavLink } from "react-router"

export const Siete = () => {
  return (
    <div className="relative w-full overflow-hidden bg-linear-to-b from-[rgb(188,143,143)] to-[rgb(86,14,14)] text-black font-sans">

    <div>
      <div className="extra-nav flex flex-col sm:flex-row justify-between px-3"></div>
    </div>

    <div>
      <nav className="extra-nav flex flex-col sm:flex-row justify-between px-3">
        <NavLink to="/proyectos">
          <MoveLeft className="icon-home" />
        </NavLink>
      </nav>
    </div>
    
    <section className="h-screen w-full p-4">
      <div className="grid h-full w-full grid-rows-2 gap-4">

      <button className="
       flex items-center
       gap-4
       rounded-xl
       bg-[#ffffff]
       px-6
       text-2xl font-semibold
       hover:brightness-110
       transition-all">
        <span className="text-black">Portada de revista hecha con IA</span>
        <NavLink to="/proyectos/siete/ocho">
          <button className="
            w-fit
            rounded-xl
            bg-[#642b2b]
            px-4 py-2
            hover:brightness-110
            transition-all
            text-white">
            Ver más
          </button>
        </NavLink>
      </button>

      <button className="
       flex items-center
       gap-4
       rounded-xl
       bg-[#ffffff]
       px-6
       text-2xl font-semibold
       hover:brightness-110
       transition-all">
        <span className="text-black">Portada de revista</span>
        <NavLink to="/proyectos/siete/nueve">
          <button className="
            w-fit
            rounded-xl
            bg-[#642b2b]
            px-4 py-2
            hover:brightness-110
            transition-all
            text-white">
            Ver más
          </button>
        </NavLink>
      </button>

     </div>
    </section>

    <section className="h-screen w-full p-4">
     <div className="grid h-full w-full grid-rows-2 gap-4">

      <button className="
       flex items-center
       gap-4
       rounded-xl
       bg-[#ffffff]
       px-6
       text-2xl font-semibold
       hover:brightness-110
       transition-all">
        <span className="text-black">Carteles</span>
        <NavLink to="/proyectos/siete/diez">
          <button className="
            w-fit
            rounded-xl
            bg-[#642b2b]
            px-4 py-2
            hover:brightness-110
            transition-all
            text-white">
            Ver más
          </button>
        </NavLink>
      </button>

      <button className="
       flex items-center
       gap-4
       rounded-xl
      bg-[#ffffff]
       px-6
       text-2xl font-semibold
       hover:brightness-110
       transition-all">
        <span className="text-black">Campaña de comunicación</span>
        <NavLink to="/proyectos/siete/once">
          <button className="
            w-fit
            rounded-xl
            bg-[#642b2b]
            px-4 py-2
            hover:brightness-110
            transition-all
            text-white">
            Ver más
          </button>
        </NavLink>
      </button>

     </div>
    </section>

    <section className="h-screen w-full p-4">
     <div className="grid h-full w-full grid-rows-2 gap-4">

      <button className="
       flex items-center
       gap-4
       rounded-xl
       bg-[#ffffff]
       px-6
       text-2xl font-semibold
       hover:brightness-110
       transition-all">
        <span className="text-black">Carteles</span>
        <NavLink to="/proyectos/siete/doce">
          <button className="
            w-fit
            rounded-xl
            bg-[#642b2b]
            px-4 py-2
            hover:brightness-110
            transition-all
            text-white">
            Ver más
          </button>
        </NavLink>
      </button>

      <button className="
       flex items-center
       gap-4
       rounded-xl
       bg-[#ffffff]
       px-6
       text-2xl font-semibold
       hover:brightness-110
       transition-all">
        <span className="text-black">Tipografía</span>
        <NavLink to="/proyectos/siete/trece">
          <button className="
            w-fit
            rounded-xl
            bg-[#642b2b]
            px-4 py-2
            hover:brightness-110
            transition-all
            text-white">
            Ver más
          </button>
        </NavLink>
      </button>

      </div>
     </section>

    </div>

  )
}
