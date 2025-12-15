import React, { useState } from 'react';
import MainLayout from './components/Layout/MainLayout';
import Home from './components/Pages/Home';
import Galeria_General from './components/Galeria_General/Galeria_General';
import Galeria_Nueva from './components/Galeria_Nueva/Galeria_Nueva';
import Contacto from './components/Pages/Contacto';
import QuienesSomos from './components/Pages/QuienesSomos';
import Biografia from './components/Pages/Biografia'; 

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
  switch(currentPage) {
    case 'home': return <Home />;
    case 'galeria_general': return <Galeria_General />;
    case 'galeria_nueva': return <Galeria_Nueva />;
    case 'contacto': return <Contacto />;
    case 'quienes': return <QuienesSomos />;
    case 'biografia': return <Biografia />; // <-- Añade este caso
    default: return <Home />;
  }
};

  return (
    <MainLayout currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {renderPage()}
    </MainLayout>
  );
}

export default App;
