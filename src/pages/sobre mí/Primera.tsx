import "./estilo.css";
import { NavLink } from "react-router";
import { HouseHeart } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

export const Primera = () => {

  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress( prev => {
        if ( prev >= 100 ) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1
      })
    }, 100)

    return () => clearTimeout(interval)
  }, [])

  return (
    <div className="relative h-screen w-full overflow-hidden bg-linear-to-b from-[rgb(128,0,0)] to-[rgb(86,14,14)] text-black font-sans">

    <div>
      <div className="extra-nav flex flex-col sm:flex-row justify-between px-3">

        <NavLink to="/">
          <HouseHeart className="icon-home" />
        </NavLink>

        </div>
      </div>

<div className="w-full min-h-screen flex items-center px-4 py-20">

  <div className="
    grid 
    grid-cols-1 
    lg:grid-cols-[1fr_2fr_1fr] 
    gap-6 
    w-full
  ">

{/* Columna iquierda*/}
   <div className="hidden lg:flex">
  <div className="w-full bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center gap-6">

    <Avatar className="w-24 h-24">
      <AvatarFallback className="bg-[rgb(128,0,0)] text-white text-3xl font-bold">
        A
      </AvatarFallback>
    </Avatar>

    <div className="text-center">
      <p className="font-bold text-[rgb(86,14,14)]">
        Amanda Orsillo
      </p>
      <p className="text-sm text-gray-600">
        Artista visual
      </p>
    </div>

    <div className="flex flex-wrap gap-2 justify-center">
      <Badge variant="secondary">Ilustración</Badge>
      <Badge variant="secondary">Diseño gráfico</Badge>
      <Badge variant="secondary">Storytelling</Badge>
      <Badge variant="secondary">Bellas Artes</Badge>
    </div>

  </div>
</div>

{/* Columna central*/}
    <Card className="w-full rounded-2xl shadow-xl">
      <CardHeader>
        <CardTitle className="text-3xl text-center text-[rgb(86,14,14)]">
          Sobre mí
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-8">

<div className="flex flex-col md:flex-row gap-10 items-center">

{/* Texto */}
          <div className="flex flex-col gap-4 text-gray-700 text-sm leading-relaxed">
            <p>
              Nacida en
              <span className="font-semibold text-[rgb(86,14,14)]"> Caracas, Venezuela </span> en 2004, se traslada a
              Valencia, España en 2017, donde realiza sus estudios de Educación
              Secundaria Obligatoria y posteriormente el bachillerato
              humanístico en el instituto María Auxiliadora (Salesianas).
            </p>

            <p>
              En 2022 inicia sus estudios en el grado de{" "}
              <span className="font-semibold">Bellas Artes</span> en la
              Universidad Politécnica de Valencia, impulsada por su vocación
              artística.
            </p>

            <p>
              Aspira a desarrollarse como{" "}
              <span className="font-semibold">
                diseñadora gráfica e ilustradora
              </span>
              , combinando estética y funcionalidad.
            </p>
          </div>
        </div>

        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Enfoque creativo</AccordionTrigger>
            <AccordionContent>
              Creación de personajes y storytelling visual, explorando nuevas
              formas de narrar historias a través de la imagen.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>Objetivo profesional</AccordionTrigger>
            <AccordionContent>
              Desarrollo de identidades visuales claras, funcionales y
              creativas.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>Formación</AccordionTrigger>
            <AccordionContent>
              Grado en Bellas Artes – Universidad Politécnica de Valencia.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

      </CardContent>
    </Card>

{/* Columna derecha */}
  <div className="hidden lg:flex">
  <div className="w-full bg-white rounded-2xl shadow-xl p-6 flex flex-col justify-center gap-6">

    <h3 className="text-lg font-bold text-center text-[rgb(86,14,14)]">
      Áreas de interés
    </h3>

    <div className="flex flex-col gap-4 text-sm text-gray-700">

      <div>
        <p className="mb-1">Ilustración</p>
         <div>
      <Progress
      value={progress} />
      </div>

      <div>
        <p className="mb-1">Diseño gráfico</p>
        <Progress value={progress} />
      </div>

      <div>
        <p className="mb-1">Storytelling visual</p>
        <Progress value={progress} />
      </div>

     </div>
    </div>
   </div>
  </div>
 </div>
</div>
</div>
  )
}