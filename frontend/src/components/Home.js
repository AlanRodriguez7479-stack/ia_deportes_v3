import axios from 'axios';
import { useEffect, useState } from 'react';

import AiClassifier from './AiClassifier';

function Home() {
  const [message, setMessage] = useState("Cargando...");

  useEffect(() => {
    axios.get(process.env.REACT_APP_BACKEND_URL + '/test')
      .then(response => {
        setMessage(response.data.message);
      })
      .catch(error => {
        console.error("Hubo un error al llamar al backend!", error);
        setMessage("Error: No se pudo conectar al backend.");
      });
  }, []);

  return (
    <div> {/* Pico.css no necesita el <article> aquí si vamos a anidar */}

      <article>
        <h2>Página de Inicio (Protegida)</h2>
        <p>Este es el contenido principal de tu aplicación.</p>
        <p>Mensaje del Backend:</p>
        <h3>{message}</h3>
      </article>

      <hr /> 

      {/* 2. Añadimos el componente de IA */}
      <AiClassifier />

    </div>
  );
}

export default Home;