import React, { Component } from "react";
import Counter from "./counter";

class Counters extends Component {
  render() {
    const { onReset, onIncrement, onDelete, onDecrement, counters, onTabChange } = this.props;
    const hasItems = counters.length > 0;
    const hasSelected = counters.some((c) => c.value > 0);

    return (
      <div className="counters-page">
        <div className="page-header">
          <div>
            <h2 className="page-title">Seus Itens</h2>
            <p className="page-subtitle">
              {hasItems ? `${counters.length} produto${counters.length !== 1 ? "s" : ""} na lista` : "Nenhum produto adicionado"}
            </p>
          </div>
          <div className="page-actions">
            {hasSelected && (
              <button className="btn-outline" onClick={onReset} title="Zerar quantidades">
                🔄 Zerar
              </button>
            )}
            <button className="btn-primary" onClick={() => onTabChange("add")}>
              ➕ Novo Item
            </button>
          </div>
        </div>

        {!hasItems ? (
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3>Lista vazia</h3>
            <p>Adicione itens para começar suas compras</p>
            <button className="btn-primary" onClick={() => onTabChange("add")}>
              Adicionar primeiro item
            </button>
          </div>
        ) : (
          <div className="counters-list">
            {counters.map((counter) => (
              <Counter
                key={counter.id}
                counter={counter}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}

        {hasSelected && (
          <div className="counters-footer">
            <button className="btn-full" onClick={() => onTabChange("summary")}>
              Ver Resumo da Compra 🧾
            </button>
          </div>
        )}
      </div>
    );
  }
}

export default Counters;