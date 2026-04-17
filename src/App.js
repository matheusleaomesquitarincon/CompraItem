import React, { Component } from "react";
import NavBar from "./components/navbar";
import Counters from "./components/counters";
import AddItem from "./components/AddItem";
import Summary from "./components/Summary";

class App extends Component {
  state = {
    activeTab: "counters",
    darkMode: false, // Estado do tema
    counters: [
      { id: 1, name: "Arroz", price: 8.99, value: 0 },
      { id: 2, name: "Feijão", price: 6.49, value: 0 },
      { id: 3, name: "Macarrão", price: 4.99, value: 0 },
    ],
    nextId: 4,
  };

  handleThemeToggle = () => {
    this.setState({ darkMode: !this.state.darkMode });
  };

  handleIncrement = (counter) => {
    const counters = [...this.state.counters];
    const index = counters.findIndex((c) => c.id === counter.id);
    counters[index] = { ...counters[index], value: counters[index].value + 1 };
    this.setState({ counters });
  };

  handleDecrement = (counter) => {
    const counters = [...this.state.counters];
    const index = counters.findIndex((c) => c.id === counter.id);
    if (counters[index].value > 0) {
      counters[index] = { ...counters[index], value: counters[index].value - 1 };
      this.setState({ counters });
    }
  };

  handleReset = () => {
    const counters = this.state.counters.map((c) => ({ ...c, value: 0 }));
    this.setState({ counters });
  };

  handleDelete = (counterId) => {
    const counters = this.state.counters.filter((c) => c.id !== counterId);
    this.setState({ counters });
  };

  handleAddItem = (name, price) => {
    const newCounter = {
      id: this.state.nextId,
      name,
      price: parseFloat(price),
      value: 0,
    };
    this.setState((prev) => ({
      counters: [...prev.counters, newCounter],
      nextId: prev.nextId + 1,
      activeTab: "counters",
    }));
  };

  handleTabChange = (tab) => {
    this.setState({ activeTab: tab });
  };

  render() {
    const { activeTab, counters, darkMode } = this.state;
    const totalItems = counters.reduce((sum, c) => sum + c.value, 0);
    const totalPrice = counters.reduce((sum, c) => sum + c.value * c.price, 0);

    return (
      <div className={`app ${darkMode ? "dark-mode" : ""}`}>
        <NavBar
          activeTab={activeTab}
          onTabChange={this.handleTabChange}
          totalItems={totalItems}
          totalPrice={totalPrice}
          darkMode={darkMode}
          onThemeToggle={this.handleThemeToggle}
        />
        <main className="main-content">
          <div className="tab-panel">
            {activeTab === "counters" && (
              <Counters
                counters={counters}
                onReset={this.handleReset}
                onIncrement={this.handleIncrement}
                onDecrement={this.handleDecrement}
                onDelete={this.handleDelete}
                onTabChange={this.handleTabChange}
              />
            )}
            {activeTab === "add" && (
              <AddItem onAddItem={this.handleAddItem} onCancel={() => this.handleTabChange("counters")} />
            )}
            {activeTab === "summary" && (
              <Summary counters={counters} onTabChange={this.handleTabChange} />
            )}
          </div>
        </main>
        
        <footer className="app-footer">
          <p>Desenvolvido por <span>Matheus Leão Mesquita Rincon</span> &copy; 2026</p>
        </footer>
      </div>
    );
  }
}

export default App;