import React from 'react';
import MyNavbar from './components/navbar'; // Importamos el componente
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import CarouselHome from './components/carouselHome';

function App() {
  return (
    <div className="App">
      {/* Aquí insertamos el Navbar */}
      <MyNavbar />

      <div className="container mt-3">
        <CarouselHome />
      </div>
      <main className="container mt-5">

      </main>
    </div>
  );
}

export default App;
