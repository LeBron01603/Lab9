class LetreroAzul extends HTMLElement {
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
          margin: 20px auto;
          max-width: 600px;
        }
        
        .letrero-container {
          background-color: #004d99;
          color: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          border: 4px solid #003366;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .letrero-container:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
        }

        .header {
          background-color: #003366;
          padding: 20px;
          text-align: center;
          font-size: 1.8rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          border-bottom: 2px solid #0059b3;
        }

        .grid-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2px;
          background-color: #0059b3; /* Gap color */
          padding: 2px;
        }

        .grid-row {
          display: grid;
          grid-template-columns: 60px 1fr;
          align-items: center;
          background-color: #004d99;
          padding: 15px 20px;
          font-size: 1.4rem;
          font-weight: 500;
          transition: background-color 0.3s ease, padding-left 0.3s ease;
          cursor: default;
        }

        .grid-row:hover {
          background-color: #0066cc;
          padding-left: 30px;
        }

        .icon {
          font-size: 1.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .text {
          letter-spacing: 1px;
        }
      </style>
      
      <div class="letrero-container">
        <div class="header">
          Directorio de Servicios
        </div>
        <div class="grid-content">
          <div class="grid-row">
            <span class="icon">⬅️</span>
            <span class="text">Salidas de Emergencia</span>
          </div>
          <div class="grid-row">
            <span class="icon">⬆️</span>
            <span class="text">Recepción Principal</span>
          </div>
          <div class="grid-row">
            <span class="icon">➡️</span>
            <span class="text">Baños y Cafetería</span>
          </div>
          <div class="grid-row">
            <span class="icon">⬇️</span>
            <span class="text">Estacionamiento</span>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('letrero-azul', LetreroAzul);
