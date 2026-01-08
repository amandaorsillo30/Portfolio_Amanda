import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { Contacto, Diez, Doce, Home, Nueve, Ocho, Primera, Proyectos, Siete, Trece } from "./pages"
import { Once } from "./pages/proyectos/siete/once/Once"

export const AppRouter = () => {

  return (
    <BrowserRouter basename="/Portfolio_Amanda/"> 
      <Routes>
        <Route path="/" element={ <Home />} />
//
        <Route path="/proyectos" element={ <Proyectos /> } />
        <Route path="/proyectos/siete" element={ <Siete /> } />
        <Route path="/proyectos/siete/ocho" element={ <Ocho /> } />
        <Route path="/proyectos/siete/nueve" element={ <Nueve /> } />
        <Route path="/proyectos/siete/diez" element={ <Diez /> } />
        <Route path="/proyectos/siete/once" element={ <Once /> } />
        <Route path="/proyectos/siete/doce" element={ <Doce /> } />
        <Route path="/proyectos/siete/trece" element={ <Trece /> } />
//
        <Route path="/sobre mí" element={ <Primera /> } />
        
//
        <Route path="/contacto" element={ <Contacto /> } />
//
        <Route path="*" element={ <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}
