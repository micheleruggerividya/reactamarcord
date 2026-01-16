import React from 'react';
import './App.css';

const matchesData = [
  { id: 1, home: "Real Madrid", away: "FC Barcelona", score: "2 - 6", date: "02/05/2009", competition: "LALIGA" },
  { id: 2, home: "Juventus FC", away: "US Lecce", score: "3 - 4", date: "25/04/2004", competition: "SERIE A" },
  { id: 3, home: "Brasile", away: "Germania", score: "1 - 7", date: "08/07/2014", competition: "WORLD CUP" },
  { id: 4, home: "FC Barcelona", away: "Man Utd", score: "3 - 1", date: "28/05/2011", competition: "CHAMPIONS" }
];

function Navbar() {
  return (
    <div className="navbar-wrapper">
      <nav className="navbar-content">
        <div className="logo">AMARCORD</div>
        <div className="nav-links">
          <span>PARTITE STORICHE</span>
          <span>COMMUNITY</span>
          <span>SHOP</span>
        </div>
      </nav>
    </div>
  );
}

function Filters() {
  return (
    <aside className="sidebar">
      <h3 className="filter-title">FILTRI:</h3>
      <button className="btn-filter">CAMPIONATI</button>
      <button className="btn-filter">COPPE EUROPEE</button>
      <button className="btn-filter">INTERNAZIONALI</button>
    </aside>
  );
}

function MatchCard({ match }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="team home">{match.home}</span>
        <span className="score">{match.score}</span>
        <span className="team away">{match.away}</span>
      </div>
      <div className="card-footer">
        <span className="date">{match.date}</span>
        <span className="badge">{match.competition}</span>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-root">
      <Navbar />
      
      {/* Questo è il contenitore che tiene tutto al centro */}
      <div className="main-container">
        <Filters />
        
        <main className="content-area">
          <h1 className="page-title">LE PARTITE IN PRIMO PIANO</h1>
          {matchesData.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </main>
      </div>

      <footer className="footer">
        © 2026 Amarcord
      </footer>
    </div>
  );
}

export default App;