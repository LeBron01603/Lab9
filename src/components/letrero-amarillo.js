class LetreroAmarillo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: 'Montserrat', sans-serif;
          margin: 40px auto;
          max-width: 800px;
        }

        .letrero-container {
          background-color: #ffd700; /* Yellow */
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
          position: relative;
          overflow: hidden;
          border: 5px solid #e6c200;
        }

        /* Bloques inclinados del título */
        .title-wrapper {
          position: relative;
          padding: 20px;
          margin-top: 10px;
          animation: float 4s ease-in-out infinite;
        }

        .skewed-bg {
          position: absolute;
          top: 0;
          left: -10%;
          width: 120%;
          height: 100%;
          background-color: #000;
          transform: skewX(-15deg);
          z-index: 1;
          border-radius: 4px;
          box-shadow: 5px 5px 15px rgba(0,0,0,0.3);
        }

        .title-text {
          position: relative;
          z-index: 2;
          color: #fff;
          font-size: 2.5rem;
          font-weight: 800;
          text-transform: uppercase;
          margin: 0;
          letter-spacing: 3px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }

        /* Flex layout para el contenido principal */
        .content-flex {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 20px;
          background-color: rgba(255, 255, 255, 0.4);
          padding: 20px;
          border-radius: 12px;
          box-shadow: inset 0 2px 10px rgba(0,0,0,0.05);
        }

        .info-section {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .info-text {
          font-size: 1.2rem;
          color: #333;
          line-height: 1.6;
          font-weight: 500;
          padding: 10px;
          border-left: 4px solid #000;
          background-color: rgba(255, 255, 255, 0.6);
          transition: transform 0.3s ease, background-color 0.3s ease;
          border-radius: 0 8px 8px 0;
        }

        .info-text:hover {
          transform: translateX(10px);
          background-color: rgba(255, 255, 255, 0.9);
        }

        .media-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }

        .image-container img {
          max-width: 200px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
          transition: transform 0.3s ease;
        }

        .image-container img:hover {
          transform: scale(1.05);
        }

        .qr-container {
          background-color: #fff;
          padding: 10px;
          border-radius: 8px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }

        .qr-container img {
          width: 100px;
          height: 100px;
          display: block;
        }

        .qr-text {
          text-align: center;
          font-size: 0.8rem;
          font-weight: 700;
          margin-top: 5px;
          color: #000;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }

        @media (max-width: 600px) {
          .content-flex {
            flex-direction: column;
          }
          .title-text {
            font-size: 1.8rem;
          }
        }
      </style>
      
      <div class="letrero-container">
        
        <div class="title-wrapper">
          <div class="skewed-bg"></div>
          <h1 class="title-text">Aviso Importante</h1>
        </div>

        <div class="content-flex">
          <div class="info-section">
            <div class="info-text">
              Mantenga la distancia de seguridad en todo momento.
            </div>
            <div class="info-text">
              Siga las instrucciones del personal capacitado.
            </div>
            <div class="info-text">
              Escanee el código QR para más información.
            </div>
          </div>

          <div class="media-section">
            <div class="image-container">
              <!-- Aseguramos la ruta asumiendo que index.html está en la raíz de src/ o el proyecto -->
              <img src="src/images/personas.png" alt="Personas interactuando" onerror="this.src='./images/personas.png'; this.onerror=null;" />
            </div>
            <div class="qr-container">
              <img src="src/images/qr.png" alt="Código QR" onerror="this.src='./images/qr.png'; this.onerror=null;" />
              <div class="qr-text">ESCANEAR</div>
            </div>
          </div>
        </div>

      </div>
    `;
  }
}

customElements.define('letrero-amarillo', LetreroAmarillo);
