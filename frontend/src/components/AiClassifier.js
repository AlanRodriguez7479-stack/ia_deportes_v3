import React, { useState } from 'react';

function AiClassifier() {
  const [imageURL, setImageURL] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setError(null);
    setPredictions([]);
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64Image = reader.result.split(',')[1];
      setImageURL(reader.result);
      classifyImage(base64Image);
    };

    reader.readAsDataURL(file);
  };

  // llama al backend (FastAPI)
  const classifyImage = (base64Image) => {
    setLoading(true);

    const fetchURL = process.env.REACT_APP_BACKEND_URL + "/classify"; 

    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        "image_base64": base64Image 
      })
    };

    fetch(fetchURL, requestOptions)
      .then(response => {
        if (!response.ok) {
          return response.json().then(err => {
            throw new Error(err.detail || "Error en el servidor");
          });
        }
        return response.json();
      })
      .then(data => {
        if (data.status.code === 10000) {
          setPredictions(data.outputs[0].data.concepts);
        } else {
          setError("Error de la API de Clarifai: " + data.status.description);
        }
      })
      .catch(err => {
        console.error("Error de Fetch:", err);
        setError(err.message || "Error: No se pudo conectar con el servidor.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <article>
      <h2>Clasificador General de IA (vía Backend)</h2>
      <p>Sube una imagen y la IA te dirá qué ve.</p>

      <input 
        type="file" 
        accept="image/*" 
        onChange={handleImageUpload} 
        disabled={loading}
      />

      {loading && <p>Clasificando... <progress></progress></p>}
      {error && <p style={{ color: 'var(--pico-color-invalid)' }}>{error}</p>}

      {imageURL && (
        <div style={{ margin: '20px 0' }}>
          <img src={imageURL} alt="Para clasificar" width="300" />
        </div>
      )}

      {predictions.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4>Resultados:</h4>
          <ul>
            {predictions
              .filter(p => p.value > 0.90)
              .map((p) => (
                <li key={p.id}>
                  <strong>{p.name}:</strong> {(p.value * 100).toFixed(1)}%
                </li>
              ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export default AiClassifier;