import React, { Component } from "react";

class Counter extends Component {
  render() {
    const { counter, onIncrement, onDecrement, onDelete } = this.props;
    const subtotal = counter.value * counter.price;
    const isSelected = counter.value > 0;

    return (
      <div className={`counter-card ${isSelected ? "selected" : ""}`}>
        <div className="counter-info">
          <div className="counter-name">{counter.name}</div>
          <div className="counter-price">
            {counter.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} / un
          </div>
          {isSelected && (
            <div className="counter-subtotal">
              Subtotal:{" "}
              <strong>
                {subtotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </strong>
            </div>
          )}
        </div>

        <div className="counter-controls">
          <button
            className="ctrl-btn danger"
            onClick={() => onDelete(counter.id)}
            title="Remover item"
          >
            🗑️
          </button>
          <div className="qty-controls">
            <button
              className="qty-btn minus"
              onClick={() => onDecrement(counter)}
              disabled={counter.value === 0}
            >
              −
            </button>
            <span className={`qty-display ${counter.value === 0 ? "zero" : ""}`}>
              {counter.value}
            </span>
            <button
              className="qty-btn plus"
              onClick={() => onIncrement(counter)}
            >
              +
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default Counter;