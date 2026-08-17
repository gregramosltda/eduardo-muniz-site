import { useState, useEffect, useRef } from 'react'
import {
  FiMenu,
  FiX,
  FiInstagram,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
  FiChevronRight,
  FiMusic,
  FiCalendar,
  FiArrowUp,
} from 'react-icons/fi'
import { SiSpotify } from 'react-icons/si'
import { FaTiktok, FaWhatsapp } from 'react-icons/fa'
import logoHeader from './assets/logo-header.png'
import logoCentral from './assets/logo-central.png'
import foto1 from './assets/foto1.png'
import foto2 from './assets/foto2.png'
import foto3 from './assets/foto3.png'
import foto4 from './assets/foto4.png'
import foto5 from './assets/foto5.png'
import './App.css'

const photos = [foto1, foto2, foto3, foto4, foto5]

const tracks = [
  { title: 'Vida Louca', duration: '3:42' },
  { title: 'Amor de Verdade', duration: '4:01' },
  { title: 'Noite Estrelada', duration: '3:28' },
  { title: 'Coração Partido', duration: '3:55' },
  { title: 'Luz na Escuridão', duration: '4:12' },
]

const shows = [
  { date: '22 Ago 2026', city: 'Blumenau, SC', venue: 'AACisd' },
  { date: '05 Set 2026', city: 'Florianópolis, SC', venue: 'Arena Marejada' },
  { date: '18 Set 2026', city: 'Joinville, SC', venue: 'Centreventos' },
  { date: '10 Out 2026', city: 'Curitiba, PR', venue: 'Live Curitiba' },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, visible }
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#musica', label: 'Música' },
    { href: '#galeria', label: 'Galeria' },
    { href: '#shows', label: 'Shows' },
    { href: '#contato', label: 'Contato' },
  ]

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        <a href="#" className="header__logo">
          <img src={logoHeader} alt="Eduardo Muniz" className="header__logo-img" />
        </a>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="header__link"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#contato" className="header__cta" onClick={() => setMenuOpen(false)}>
            Fale Conosco
          </a>
        </nav>

        <button
          className="header__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <img src={foto1} alt="" className="hero__bg-img" />
        <div className="hero__overlay" />
      </div>
      <div className="hero__content">
        <img src={logoCentral} alt="Eduardo Muniz" className="hero__logo" />
        <p className="hero__subtitle">
          Para ninguém sofrer sozinho
        </p>
        <div className="hero__actions">
          <a href="#musica" className="btn btn--primary">
            <FiMusic />
            Ou Agora
          </a>
          <a href="#shows" className="btn btn--outline">
            <FiCalendar />
            Próximos Shows
          </a>
        </div>
        <div className="hero__socials">
          <a href="#" aria-label="Instagram"><FiInstagram /></a>
          <a href="#" aria-label="YouTube"><FiYoutube /></a>
          <a href="#" aria-label="Spotify"><SiSpotify /></a>
          <a href="#" aria-label="TikTok"><FaTiktok /></a>
        </div>
      </div>
      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}

function Sobre() {
  const { ref, visible } = useInView()

  return (
    <section id="sobre" className="sobre" ref={ref}>
      <div className={`sobre__inner ${visible ? 'animate-in' : ''}`}>
        <div className="sobre__image-wrap">
          <img src={foto2} alt="Eduardo Muniz" className="sobre__image" />
          <div className="sobre__image-border" />
        </div>
        <div className="sobre__text">
          <span className="section-tag">Sobre o Artista</span>
          <h2 className="section-title">Uma história de paixão e música</h2>
          <p>
            Eduardo Muniz é um cantor e compositor que nasceu com a música na alma.
            Criado em Blumenau, Santa Catarina, desde cedo mostrou uma conexão
            especial com a música, influenciado pelos grandes nomes da música
            sertaneja e pop brasileira.
          </p>
          <p>
            Com uma voz marcante e carismática, Eduardo conquistou o público ao
            longo dos anos, apresentando-se em eventos, festivais e casas de
            show por todo o Brasil. Suas composições misturam emoção, autenticidade
            e uma energia contagiente que faz qualquer plateia se conectar.
          </p>
          <p>
            Hoje, com um repertório que vai das baladas românticas às faixas de
            alta energia, Eduardo consolidou-se como um dos artistas mais
            promissores da cena musical brasileira.
          </p>
          <div className="sobre__stats">
            <div className="sobre__stat">
              <span className="sobre__stat-number">500+</span>
              <span className="sobre__stat-label">Shows Realizados</span>
            </div>
            <div className="sobre__stat">
              <span className="sobre__stat-number">50K+</span>
              <span className="sobre__stat-label">Fãs nas Redes</span>
            </div>
            <div className="sobre__stat">
              <span className="sobre__stat-number">10+</span>
              <span className="sobre__stat-label">Anos de Carreira</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Musica() {
  const { ref, visible } = useInView()

  return (
    <section id="musica" className="musica" ref={ref}>
      <div className={`musica__inner ${visible ? 'animate-in' : ''}`}>
        <span className="section-tag">Discografia</span>
        <h2 className="section-title">Músicas</h2>
        <p className="section-subtitle">Ouça os maiores hits do Eduardo Muniz</p>

        <div className="musica__grid">
          <div className="musica__highlight">
            <img src={foto3} alt="Destaque" className="musica__highlight-img" />
            <div className="musica__highlight-overlay">
              <FiMusic className="musica__highlight-icon" />
              <span>Ouvir Destaque</span>
            </div>
          </div>

          <div className="musica__tracks">
            {tracks.map((track, i) => (
              <div key={i} className="track">
                <span className="track__number">{String(i + 1).padStart(2, '0')}</span>
                <div className="track__info">
                  <span className="track__title">{track.title}</span>
                  <span className="track__duration">{track.duration}</span>
                </div>
                <button className="track__play" aria-label={`Tocar ${track.title}`}>
                  <FiChevronRight />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="musica__platforms">
          <a href="#" className="musica__platform">
            <SiSpotify /> Spotify
          </a>
          <a href="#" className="musica__platform">
            <FiYoutube /> YouTube Music
          </a>
          <a href="#" className="musica__platform">
            <FiMusic /> Apple Music
          </a>
        </div>
      </div>
    </section>
  )
}

function Galeria() {
  const { ref, visible } = useInView()
  const [active, setActive] = useState(0)

  return (
    <section id="galeria" className="galeria" ref={ref}>
      <div className={`galeria__inner ${visible ? 'animate-in' : ''}`}>
        <span className="section-tag">Galeria</span>
        <h2 className="section-title">Momentos</h2>
        <p className="section-subtitle">Conheça um pouco da rotina e bastidores</p>

        <div className="galeria__main">
          <img
            src={photos[active]}
            alt={`Eduardo Muniz - Foto ${active + 1}`}
            className="galeria__main-img"
          />
        </div>

        <div className="galeria__thumbs">
          {photos.map((p, i) => (
            <button
              key={i}
              className={`galeria__thumb ${i === active ? 'galeria__thumb--active' : ''}`}
              onClick={() => setActive(i)}
            >
              <img src={p} alt={`Thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Shows() {
  const { ref, visible } = useInView()

  return (
    <section id="shows" className="shows" ref={ref}>
      <div className={`shows__inner ${visible ? 'animate-in' : ''}`}>
        <span className="section-tag">Agenda</span>
        <h2 className="section-title">Próximos Shows</h2>
        <p className="section-subtitle">Confira onde o Eduardo estará se apresentando</p>

        <div className="shows__list">
          {shows.map((show, i) => (
            <div key={i} className="show-card">
              <div className="show-card__date">
                <FiCalendar />
                <span>{show.date}</span>
              </div>
              <div className="show-card__info">
                <h3 className="show-card__city">{show.city}</h3>
                <p className="show-card__venue">{show.venue}</p>
              </div>
              <a href="#contato" className="show-card__btn">
                Ingressos
                <FiChevronRight />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const { ref, visible } = useInView()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section className="newsletter" ref={ref}>
      <div className={`newsletter__inner ${visible ? 'animate-in' : ''}`}>
        <div className="newsletter__content">
          <FiMail className="newsletter__icon" />
          <h2 className="newsletter__title">Fique por dentro</h2>
          <p className="newsletter__text">
            Cadastre-se e receba novidades exclusivas, lançamentos e datas de shows
          </p>
          {submitted ? (
            <p className="newsletter__success">
              Obrigado! Você receberá nossas novidades em breve.
            </p>
          ) : (
            <form className="newsletter__form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter__input"
              />
              <button type="submit" className="btn btn--primary newsletter__btn">
                Cadastrar
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Contato() {
  const { ref, visible } = useInView()

  return (
    <section id="contato" className="contato" ref={ref}>
      <div className={`contato__inner ${visible ? 'animate-in' : ''}`}>
        <span className="section-tag">Contato</span>
        <h2 className="section-title">Fale Conosco</h2>
        <p className="section-subtitle">Para shows, parcerias e imprensa</p>

        <div className="contato__grid">
          <div className="contato__card">
            <FiMail className="contato__card-icon" />
            <h3>E-mail</h3>
            <a href="mailto:contato@eduardomuniz.com.br">contato@eduardomuniz.com.br</a>
          </div>
          <div className="contato__card">
            <FaWhatsapp className="contato__card-icon" />
            <h3>WhatsApp</h3>
            <a href="#">(47) 99999-0000</a>
          </div>
          <div className="contato__card">
            <FiInstagram className="contato__card-icon" />
            <h3>Instagram</h3>
            <a href="#">@eduardomuniz</a>
          </div>
          <div className="contato__card">
            <FiMapPin className="contato__card-icon" />
            <h3>Localização</h3>
            <span>Blumenau, SC - Brasil</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={logoHeader} alt="Eduardo Muniz" className="footer__logo-img" />
            <p>Para ninguém sofrer sozinho</p>
          </div>
          <div className="footer__links">
            <a href="#sobre">Sobre</a>
            <a href="#musica">Música</a>
            <a href="#galeria">Galeria</a>
            <a href="#shows">Shows</a>
            <a href="#contato">Contato</a>
          </div>
          <div className="footer__socials">
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" aria-label="YouTube"><FiYoutube /></a>
            <a href="#" aria-label="Spotify"><SiSpotify /></a>
            <a href="#" aria-label="TikTok"><FaTiktok /></a>
            <a href="#" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; 2026 Eduardo Muniz. Todos os direitos reservados.</p>
          <a href="mailto:contato@eduardomuniz.com.br">
            <FiPhone /> contato@eduardomuniz.com.br
          </a>
        </div>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return show ? (
    <button
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
    >
      <FiArrowUp />
    </button>
  ) : null
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Musica />
        <Galeria />
        <Shows />
        <Newsletter />
        <Contato />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
