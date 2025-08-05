
import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import backgroundMusic from './assets/audio/background-music.mp3';
import muteIcon from './assets/icons/mute.png';
import soundOnIcon from './assets/icons/sound-on.png';
import swordIcon from './assets/icons/sword.png';
import bowIcon from './assets/icons/bow.png';
import bookIcon from './assets/icons/book.png';
import shieldIcon from './assets/icons/shield.png';
import staffIcon from './assets/icons/staff.png';
import daggerIcon from './assets/icons/dagger.png';

import twitterIcon from './assets/icons/twitter.png';
import instagramIcon from './assets/icons/instagram.png';
import youtubeIcon from './assets/icons/youtube-new.png';

function App() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isMuted, setMuted] = useState(false);
  const audioRef = useRef(null);

  const toggleMenu = () => setMenuOpen(!isMenuOpen);

  const toggleMute = () => {
    setMuted(!isMuted);
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
    }
  }, []);

  return (
    <div className="App" style={{ fontFamily: '"Pirata One", serif', cursor: 'url(./assets/icons/mousegif.gif) 16 16, auto' }}>
      <audio
        ref={audioRef}
        autoPlay
        loop
        muted={isMuted}
        src={backgroundMusic}
      />

      <button
        onClick={toggleMute}
        className="mute-button hover-effect"
        title={isMuted ? 'Activar sonido' : 'Silenciar música'}
      >
        <img
          src={isMuted ? muteIcon : soundOnIcon}
          alt={isMuted ? 'Muted' : 'Sound On'}
          className="hover-effect"
        />
      </button>

      <header className="header">
        <div className="top-bar">
          <img src={swordIcon} alt="Sword" className="hover-icon hover-effect" />
          <img src={bowIcon} alt="Bow" className="hover-icon hover-effect" />
          <img src={bookIcon} alt="Book" className="hover-icon hover-effect" />
          <img src={shieldIcon} alt="Shield" className="hover-icon hover-effect" />
          <img src={staffIcon} alt="Staff" className="hover-icon hover-effect" />
          <img src={daggerIcon} alt="Dagger" className="hover-icon hover-effect" />
          <button className="menu-toggle hover-effect" onClick={toggleMenu}>
            <img src="./assets/icons/hamburger-menu.png" alt="Menú" className="hover-effect" />
          </button>
        </div>
        <h1 className="title">WikiWars</h1>
        <h2 className="subtitle">Una WikiFansite para hacer tu experiencia más agradable en el juego</h2>
        <button className="cta-button hover-effect">Sigue en Línea</button>
      </header>

      {isMenuOpen && <div className="menu-overlay" onClick={toggleMenu} />}

      <div className={`menu-slide ${isMenuOpen ? 'open' : ''}`}>
        <h3 style={{ fontFamily: '"Pirata One", serif' }}>WikiWars</h3>
        <a href="#contactame">Contactame</a>
        <a href="#misiones">Misiones</a>
        <a href="#clases">Clases</a>
        <a href="#bosses">Bosses</a>
        <a href="#loot">Loot</a>
        <a href="#guias">Guias</a>
      </div>

      <main>
        <section className="section" id="contactame">Sección: Contactame (placeholder)</section>
        <section className="section" id="misiones">Sección: Misiones (placeholder)</section>
        <section className="section" id="clases">Sección: Clases (placeholder)</section>
        <section className="section" id="bosses">Sección: Bosses (placeholder)</section>
        <section className="section" id="loot">Sección: Loot (placeholder)</section>
        <section className="section" id="guias">Sección: Guias (placeholder)</section>
      </main>

      <footer className="footer">
        <div className="social-icons">
          <img src={twitterIcon} alt="Twitter" className="hover-icon hover-effect" />
          <img src={instagramIcon} alt="Instagram" className="hover-icon hover-effect" />
          <img src={youtubeIcon} alt="YouTube" className="hover-icon hover-effect" />
        </div>
        <p>Fansite 2025 By Sectario. All rights reserved. Para jugadores mayores de 13 años. Fansite no oficial.</p>
      </footer>
    </div>
  );
}

export default App;
