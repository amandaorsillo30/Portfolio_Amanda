import "./estilo.css";
import { NavLink } from "react-router";
import { HouseHeart, Instagram, Linkedin, Loader2, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Contacto = () => {
  const [estLoading, setEstLoading] = useState<boolean>(false);

  const mittereSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setEstLoading(true);
  await new Promise(resolve => setTimeout(resolve, 2000));
  setEstLoading(false);
  window.location.reload();
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-linear-to-b from-[rgb(128,0,0)] to-[rgb(86,14,14)] text-black font-sans">

    <div>
      <div className="extra-nav flex flex-col sm:flex-row justify-between px-3">

        <NavLink to="/">
          <HouseHeart className="icon-home" />
        </NavLink>

        </div>
      </div>

{/* Formulario */}

    <div className="w-full flex justify-center mt-24 px-4 pb-10">
      <form className="w-full max-w-md bg-white rounded-xl shadow-lg p-20 flex flex-col gap-3"
          onSubmit={ mittereSubmit }>

          <h2 className="text-xl font-bold text-center text-[rgb(86,14,14)]">
            Contáctame
          </h2>

          <label className="text-sm font-medium">Nombre</label>
          <input
            type="text"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgb(128,0,0)]"
            placeholder="Tu nombre"
          />

          <label className="text-sm font-medium">Correo</label>
          <input
            type="email"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgb(128,0,0)]"
            placeholder="tucorreo@email.com"
          />

          <label className="text-sm font-medium">Mensaje</label>
          <textarea
            rows={4}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgb(128,0,0)] resize-none"
            placeholder="Escribe tu mensaje..."
          ></textarea>

          <Button
          type="submit"
          className="w-full bg-[rgb(120,20,20)] hover:bg-[rgb(90,15,15)] text-white py-2 rounded-lg transition-all"
          disabled={ estLoading }>
           {estLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
           {estLoading ? "Enviando" : "Enviar"}
          </Button>

          <div className="space-y-4 text-center md:text-left text-gray-400">
   <div className="flex gap-8 justify-center">
        
     <X className="x-10 h-10 hover:text-white " />
     <Instagram className="x-10 h-10 hover:text-white" />
     <Linkedin className="x-10 h-10 hover:text-white" />
     <MessageCircle className="x-10 h-10 hover:text-white" />
              
     </div>
    </div>
        </form>
      </div>
   </div>
  )
}