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
        }

        .letrero-amarillo {
            width: 340px;
            background: var(--amarillo, #e6b34a);
            padding: 25px;
            border-radius: 15px;
            text-align: center;

            box-shadow: 0 10px 25px rgba(0,0,0,0.25);

            animation: entrada 0.8s ease;
            transition: transform 0.3s ease;
        }

        .letrero-amarillo:hover {
            transform: translateY(-6px);
        }
        
        .contenido {
            display: flex;
            flex-direction: column;
            gap: 20px;
            align-items: center;
        }

        .titulo {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin: 0;
        }

        .bloque {
            display: inline-block;
            padding: 10px 16px;
            font-weight: bold;
            color: white;
            font-size: 22px;
            border-radius: 6px;
            letter-spacing: 1px;

            box-shadow: 2px 4px 8px rgba(0,0,0,0.2);

            transition: all 0.3s ease;
        }

        .azul {
            background: #3ec1d3;
            transform: rotate(-4deg);
            animation: flotar 3s infinite;
        }

        .morado {
            background: #7d4ac7;
            transform: rotate(4deg);
            animation: flotar 3s infinite reverse;
        }

        .bloque:hover {
            transform: scale(1.1) rotate(0deg);
        }

        .mensaje {
            font-size: 15px;
            text-align: center;
            font-weight: 500;
            margin: 0;
        }

        .mensaje strong {
            font-weight: bold;
        }

        /* IMAGEN PERSONAS */

        .imagen-cartel {
            width: 100%;
            display: flex;
            justify-content: center;
        }

        .imagen-cartel img {
            width: 100%;
            height: auto;
            object-fit: cover;

            border-radius: 10px;

            transition: transform 0.4s ease;
        }

        .imagen-cartel img:hover {
            transform: scale(1.03);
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

        @keyframes flotar {
            0% { transform: translateY(0) rotate(-4deg); }
            50% { transform: translateY(-6px) rotate(0deg); }
            100% { transform: translateY(0) rotate(-4deg); }
        }
      </style>
      
      <section class="letrero-amarillo">
          <div class="contenido">

              <h1 class="titulo">
                  <span class="bloque azul">¡LA SEDE</span>
                  <span class="bloque morado">TE ACOMPAÑA!</span>
              </h1>

              <p class="mensaje">
                  El respeto no se negocia <br>
                  <strong>¡Pará ya de acosar!</strong>
              </p>

              <div class="imagen-cartel">
                  <img src="images/personas.png" alt="">
              </div>

          </div>
      </section>
    `;
  }
}

customElements.define('letrero-amarillo', LetreroAmarillo);
