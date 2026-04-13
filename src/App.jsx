import { useState } from 'react'
import './App.css'
import CryptoJS from 'crypto-js';

function App() {
  const [formData, setFormData] = useState({
    mensaje: ''
  })
  const [resultado, setResultado] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const cifrar = (texto) => {
    var textoCifrado = CryptoJS.AES.encrypt(texto, '12345678').toString();
    return textoCifrado;
  }
  const descifrar = (texto) => {
    var bytes = CryptoJS.AES.decrypt(texto, '12345678');
    var textoDescifrado = bytes.toString(CryptoJS.enc.Utf8);
    return textoDescifrado;
  }

  const handleEncrypt = () => {
    setResultado(cifrar(formData.mensaje))
  }

  const handleDecrypt = () => {
    setResultado(descifrar(formData.mensaje))
  }

  return (
    <main className="app-container">
      <h1>Cifrar / Descifrar</h1>

      <div className="simple-form">
        <div className="form-group">
          <textarea
            id="mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            placeholder="Escribe tu mensaje a cifrar aquí"
          />
        </div>

        <div className="button-group">
          <button type="button" onClick={handleEncrypt}>
            Cifrar
          </button>
          <button type="button" onClick={handleDecrypt}>
            Descifrar
          </button>
        </div>

        <br></br>

        <div className="form-group">
          <textarea
            value={resultado}
            readOnly
            placeholder="Aquí aparecerá el texto cifrado o descifrado"
          />
        </div>
      </div>
    </main>
  )
}

export default App
