import React from "react";

const Summary = ({ counters, onTabChange }) => {
  const selectedItems = counters.filter((c) => c.value > 0);
  const total = selectedItems.reduce((sum, c) => sum + c.value * c.price, 0);
  const totalUnits = selectedItems.reduce((sum, c) => sum + c.value, 0);

  return (
    <div className="summary-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Resumo da Compra</h2>
          <p className="page-subtitle">
            {selectedItems.length > 0
              ? `${selectedItems.length} produto${selectedItems.length !== 1 ? "s" : ""} selecionado${selectedItems.length !== 1 ? "s" : ""}`
              : "Nenhum produto selecionado"}
          </p>
        </div>
      </div>

      {selectedItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🧾</div>
          <h3>Carrinho vazio</h3>
          <p>Adicione quantidades aos itens para ver o resumo</p>
          <button className="btn-primary" onClick={() => onTabChange("counters")}>
            Ver Itens
          </button>
        </div>
      ) : (
        <>
          <div className="summary-table-wrap">
            <table className="summary-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th className="text-right">Preço</th>
                  <th className="text-center">Qtd</th>
                  <th className="text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {selectedItems.map((item) => {
                  const subtotal = item.value * item.price;
                  return (
                    <tr key={item.id}>
                      <td className="item-name-cell">{item.name}</td>
                      <td className="text-right text-muted">
                        {item.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                      </td>
                      <td className="text-center">
                        <span className="qty-badge">{item.value}</span>
                      </td>
                      <td className="text-right subtotal-cell">
                        {subtotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="summary-totals">
            <div className="totals-row">
              <span>Total de unidades</span>
              <span>{totalUnits} un</span>
            </div>
            <div className="totals-row total">
              <span>💰 Total da compra</span>
              <span className="total-value">
                {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </span>
            </div>
          </div>

          <button className="btn-outline full-width" onClick={() => onTabChange("counters")}>
            ← Voltar aos Itens
          </button>
        </>
      )}
    </div>
  );
};

export default Summary;