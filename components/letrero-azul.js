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
        }

        .letrero-azul {
            width: 300px;
            background: var(--azul, #0d2f5b);
            color: var(--blanco, #ffffff);
            display: flex;
            flex-direction: column;
            border-radius: 6px;
            overflow: hidden;
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);

            animation: entrada 0.8s ease;
            transition: transform 0.3s ease;
        }
        
        .letrero-azul:hover {
            transform: scale(1.02);
        }

        .panel {
            display: grid;
            grid-template-rows: repeat(5, 1fr);
        }
        
        .item {
            padding: 15px;
            border-bottom: 1px solid rgba(255,255,255,0.3);
            display: flex;
            justify-content: space-between;
            align-items: center;

            transition: all 0.3s ease;
        }

        .item:hover {
            background: rgba(255,255,255,0.15);
            transform: translateX(10px);
        }

        .item span {
            transition: transform 0.3s ease;
        }

        .item:hover span {
            transform: translateX(6px);
        }
        
        .footer {
            background: var(--gris, #e5e5e5);
            color: black;
            text-align: center;
            padding: 10px;
            font-weight: bold;
        }

        @keyframes entrada {
            from {
                opacity: 0;
                transform: translateY(25px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
      </style>

      <section class="letrero-azul">
          <div class="panel">
              <div class="item">Aulas 5, 6, 7 <span>→</span></div>
              <div class="item">Apoyo Informático <span>→</span></div>
              <div class="item">Servidores <span>→</span></div>
              <div class="item">Laboratorio 1 y 2 <span>→</span></div>
              <div class="item">Coordinación Informática Empresarial <span>→</span></div>
          </div>
          <div class="footer">UCR</div>
      </section>
    `;
  }
}

customElements.define('letrero-azul', LetreroAzul);
