import React from "react";

const NavBar = ({ activeTab, onTabChange, totalItems, totalPrice, darkMode, onThemeToggle }) => {
  const tabs = [
    { id: "counters", label: "Itens", icon: "🛒" },
    { id: "add", label: "Adicionar", icon: "➕" },
    { id: "summary", label: "Resumo", icon: "🧾" },
  ];

  return (
    <header className="app-header">
      <div className="header-top">
        <div className="brand">
          <span className="brand-icon">🛍️</span>
          <span className="brand-name">Minha Lista</span>
        </div>
        <div className="header-actions">
          <button 
            className="theme-toggle-btn" 
            onClick={onThemeToggle}
            title={darkMode ? "Ativar Modo Claro" : "Ativar Modo Escuro"}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <div className="header-stats">
            <div className="stat-chip">
              <span className="stat-value">{totalItems}</span>
              <span className="stat-label">itens</span>
            </div>
            <div className="stat-chip accent">
              <span className="stat-value">
                {totalPrice.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </span>
              <span className="stat-label">total</span>
            </div>
          </div>
        </div>
      </div>
      <nav className="tab-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => onTabChange(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
};

export default NavBar;