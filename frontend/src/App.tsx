export default function App() {
  return (
    <>
      <header>
        <div className="header-container">
          <div className="logo-area">
            <img src="/imagens/logo.jpeg" alt="Tete Cake's Logo" className="nav-logo" />
            <span className="brand-name">Tete Cake's</span>
          </div>
          <nav>
            <ul>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre Nós</a></li>
              <li><a href="#produtos">Nossos Brownies</a></li>
              <li><a href="#galeria">Galeria</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section
        id="inicio"
        className="hero"
        style={{
          background: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/imagens/brownie-classico.jpeg') no-repeat center center/cover"
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Tete Cake's - Afeto e Cacau</h1>
          <p className="hero-subtitle">Especialistas em transformar brownie em momentos inesquecíveis.</p>
          <a
            href="https://wa.me/5598985515803?text=Ol%C3%A1%2C+quero+fazer+uma+encomenda+da+TETE+CAKE%E2%80%99S."
            target="_blank"
            className="btn-encomenda-hero"
            rel="noreferrer"
          >
            Encomende Via WhatsApp
          </a>
        </div>
      </section>

      <section id="sobre" className="sobre">
        <div className="sobre-container">
          <div className="sobre-content">
            <h2>Sobre Nós</h2>
            <p>A <strong>Tete Cake's</strong> nasceu em <strong>2024</strong> da paixão por criar brownies perfeitos. Cada fatia, cada camada e cada recheio são elaborados com o máximo carinho e ingredientes premium.</p>

            <div className="especialidade-box">
              <h3>Nossa Especialidade</h3>
              <p>Somos mestres na arte do brownie. Nossa receita exclusiva garante aquela casquinha crocante por fora e um interior denso e macio, elevado por recheios artesanais de chocolate, leite ninho e outros segredos.</p>
            </div>

            <p className="sobre-footer">Acreditamos que todo momento doce deve ser repleto de afeto e cacau.</p>
          </div>
        </div>
      </section>

      <section id="produtos" className="produtos">
        <h2>Nossos Brownies</h2>
        <div className="produtos-grid">
          <div className="produto-card">
            <div className="produto-img-wrapper">
              <img src="/imagens/brownie-classico.jpeg" alt="O Clássico de Camadas" />
            </div>
            <div className="produto-info">
              <h3>O Clássico de Camadas</h3>
              <p>Brownie denso com generoso recheio de brigadeiro branco e preto, finalizado com mini-brownies de chocolate.</p>
              <a
                href="https://wa.me/5598985515803?text=Ol%C3%A1%2C+gostaria+de+encomendar+o+O+Cl%C3%A1ssico+de+Camadas"
                target="_blank"
                className="btn-card"
                rel="noreferrer"
              >
                Encomendar
              </a>
            </div>
          </div>

          <div className="produto-card">
            <div className="produto-img-wrapper">
              <img src="/imagens/brownie-festa.jpeg" alt="O Brownie de Festa" />
            </div>
            <div className="produto-info">
              <h3>O Brownie de Festa</h3>
              <p>Nosso naked brownie coberto com brigadeiro gourmet, morangos frescos selecionados e Kinder Bueno.</p>
              <a
                href="https://wa.me/5598985515803?text=Ol%C3%A1%2C+gostaria+de+encomendar+o+O+Brownie+de+Festa"
                target="_blank"
                className="btn-card"
                rel="noreferrer"
              >
                Encomendar
              </a>
            </div>
          </div>

          <div className="produto-card">
            <div className="produto-img-wrapper">
              <img src="/imagens/brownie-amor.jpeg" alt="Mimo de Coração" />
            </div>
            <div className="produto-info">
              <h3>Mimo de Coração</h3>
              <p>Mini-brownies em formato de coração com cobertura texturizada de brigadeiro rosa e confeitos delicados.</p>
              <a
                href="https://wa.me/5598985515803?text=Ol%C3%A1%2C+gostaria+de+encomendar+o+Mimo+de+Cora%C3%A7%C3%A3o"
                target="_blank"
                className="btn-card"
                rel="noreferrer"
              >
                Encomendar
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="galeria" className="galeria">
        <h2>Galeria</h2>
        <div className="galeria-grid">
          <div className="galeria-item"><img src="/imagens/brownie-classico.jpeg" alt="Brownie Tete Cakes" /></div>
          <div className="galeria-item"><img src="/imagens/brownie-festa.jpeg" alt="Brownie com Morango" /></div>
          <div className="galeria-item"><img src="/imagens/brownie-amor.jpeg" alt="Brownie Coração" /></div>
          <div className="galeria-item"><img src="/imagens/caixa-degustacao.jpeg" alt="Caixa de Doces" /></div>
        </div>
      </section>

      <section id="contato" className="contato">
        <div className="contato-container">
          <h2>Contato</h2>
          <p className="contato-chamada">Faça sua encomenda ou tire dúvidas conosco!</p>

          <div className="contato-detalhes">
            <div className="info-item">
              <span className="icon">📞</span>
              <p><strong>WhatsApp:</strong> (98) 98551-5803</p>
            </div>
            <div className="info-item">
              <span className="icon">✨</span>
              <p>Atendimento sob encomenda com todo o afeto.</p>
            </div>
          </div>

          <a
            href="https://wa.me/5598985515803?text=Ol%C3%A1%2C%20quero%20fazer%20uma%20encomenda%20da%20TETE%20CAKE%E2%80%99S."
            target="_blank"
            className="btn-whatsapp-final"
            rel="noreferrer"
          >
            Chamar no WhatsApp Agora
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <img src="/imagens/logo.jpeg" alt="Logo Tete Cakes" className="footer-logo" />
          <p>&copy; 2026 Tete Cake&apos;s - Afeto e Cacau. Todos os direitos reservados.</p>
          <p className="desenvolvido">Feito com muito carinho</p>
        </div>
      </footer>
    </>
  )
}
