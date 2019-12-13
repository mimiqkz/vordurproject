import React from 'react';
import './Navbar.scss';

export default function Navbar() {
  return (
    <div className="Navbar">
      <div className="Navbar__main">
        <ul className="Navbar__list">
          <li className="Navbar__logo"><a href="link homepage"></a></li>
          <li><a href="some link">Einstaklingar</a></li>
          <li><a href="some link">Fyrirtæki</a></li>
          <li><a href="some link">Tjón</a></li>
          <li><a href="some link">Vörður</a></li>
        </ul>
      </div>
      <div className="Navbar__right">
        <div className="Navbar__user"></div>
        <div className="Navbar__search"></div>
        <div className="Navbar__report"><a href="some link">Tilkynna tjón</a></div>
      </div>
    </div>
  )
}