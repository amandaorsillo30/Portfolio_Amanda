import './estilo.css';
import { NavLink } from 'react-router';
import { MoveLeft } from 'lucide-react';

export const Once = () => {
   return (
    <div className="relative w-full min-h-screen bg-linear-to-b from-[rgb(188,143,143)] to-[rgb(86,14,14)] font-sans text-black">

  <nav className="extra-nav flex flex-col sm:flex-row justify-between px-6">
    <NavLink to="/proyectos/siete">
      <MoveLeft className="icon-arrow" />
    </NavLink>
  </nav>

{/* Contenedor central */}
  <div className="flex items-center justify-center px-6 py-12">
    <div className="
        max-w-5xl w-full
        grid grid-cols-1 md:grid-cols-2
        gap-8
        items-center
        bg-white
        backdrop-blur-md
        rounded-2xl
        p-8
        shadow-xl
        mt-12">

{/* Imagen */}
      <div className="flex justify-center">
        <img
          src="/Portfolio_Amanda/Photos/Cartel11.png"
          alt=""
          className="
            w-full max-w-sm
            rounded-xl
            object-cover
            shadow-lg"/>
      </div>

{/* Texto */}
      <div className="flex flex-col gap-4 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold">
          Cartel
        </h1>

        <p className="leading-relaxed">
          Sampler,
          2024,
          InDesign
        </p>
      </div>

    </div>
  </div>

  {/* Contenedor central */}
  <div className="flex items-center justify-center px-6 py-12">
    <div className="
        max-w-5xl w-full
        grid grid-cols-1 md:grid-cols-2
        gap-8
        items-center
        bg-white
        backdrop-blur-md
        rounded-2xl
        p-8
        shadow-xl">

{/* Imagen */}
      <div className="flex justify-center">
        <img
          src="/Portfolio_Amanda/Photos/Cartel6.png"
          alt=""
          className="
            w-full max-w-sm
            rounded
            object-cover
            shadow-lg"/>
      </div>

{/* Texto */}
      <div className="flex flex-col gap-4 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold">
          Banner
        </h1>

        <p className="leading-relaxed">
          Sampler,
          2024,
          InDesign
        </p>
      </div>

    </div>
  </div>

{/* Contenedor central */}
  <div className="flex items-center justify-center px-6 py-12">
    <div className="
        max-w-5xl w-full
        grid grid-cols-1 md:grid-cols-2
        gap-8
        items-center
        bg-white
        backdrop-blur-md
        rounded-2xl
        p-8
        shadow-xl">

{/* Imagen */}
      <div className="flex justify-center">
        <img
          src="/Portfolio_Amanda/Photos/Cartel7.png"
          alt=""
          className="
            w-full max-w-sm
            rounded-xl
            object-cover
            shadow-lg"/>
      </div>

      <div className="flex justify-center">
        <img
          src="/Portfolio_Amanda/Photos/Cartel8.png"
          alt=""
          className="
            w-full max-w-sm
            rounded-xl
            object-cover
            shadow-lg"/>
      </div>

{/* Texto */}
      <div className="flex flex-col gap-4 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold">
          Pareja de banderolas
        </h1>

        <p className="leading-relaxed">
          Sampler,
          2024,
          InDesign
        </p>
      </div>

    </div>
  </div>

{/* Contenedor central */}
  <div className="flex items-center justify-center px-6 py-12">
    <div className="
        max-w-5xl w-full
        grid grid-cols-1 md:grid-cols-2
        gap-8
        items-center
        bg-white
        backdrop-blur-md
        rounded-2xl
        p-8
        shadow-xl">

{/* Imagen */}
      <div className="flex justify-center">
        <img
          src="/Portfolio_Amanda/Photos/Cartel9.png"
          alt=""
          className="
            w-full max-w-sm
            rounded-xl
            object-cover
            shadow-lg"/>
      </div>

      <div className="flex justify-center">
        <img
          src="/Portfolio_Amanda/Photos/Cartel10.png"
          alt=""
          className="
            w-full max-w-sm
            rounded-xl
            object-cover
            shadow-lg"/>
      </div>

{/* Texto */}
      <div className="flex flex-col gap-4 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold">
          Folleto
        </h1>

        <p className="leading-relaxed">
          Sampler,
          2024,
          InDesign
        </p>
      </div>

    </div>
  </div>
</div>
  )
}
