import React from 'react';
import MyNavbar from './components/navbar'; // Importamos el componente
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Aquí insertamos el Navbar */}
      <MyNavbar />

      <main className="container mt-5">

      </main>
    </div>
  );
}

export default App;
