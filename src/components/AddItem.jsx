import React, { Component } from "react";

class AddItem extends Component {
  state = {
    name: "",
    price: "",
    errors: {},
  };

  validate = () => {
    const errors = {};
    if (!this.state.name.trim()) errors.name = "Nome é obrigatório";
    if (!this.state.price) {
      errors.price = "Preço é obrigatório";
    } else if (isNaN(this.state.price) || parseFloat(this.state.price) <= 0) {
      errors.price = "Preço deve ser um valor positivo";
    }
    return errors;
  };

  handleSubmit = () => {
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }
    this.props.onAddItem(this.state.name.trim(), this.state.price);
    this.setState({ name: "", price: "", errors: {} });
  };

  handleChange = (field, value) => {
    this.setState({ [field]: value, errors: { ...this.state.errors, [field]: null } });
  };

  handleKeyDown = (e) => {
    if (e.key === "Enter") this.handleSubmit();
  };

  render() {
    const { name, price, errors } = this.state;
    const { onCancel } = this.props;

    return (
      <div className="add-item-page">
        <div className="page-header">
          <div>
            <h2 className="page-title">Novo Item</h2>
            <p className="page-subtitle">Preencha os dados do produto</p>
          </div>
        </div>

        <div className="form-card">
          <div className="form-group">
            <label className="form-label">Nome do produto</label>
            <input
              className={`form-input ${errors.name ? "error" : ""}`}
              type="text"
              placeholder="Ex: Leite integral"
              value={name}
              onChange={(e) => this.handleChange("name", e.target.value)}
              onKeyDown={this.handleKeyDown}
              autoFocus
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Preço unitário (R$)</label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">R$</span>
              <input
                className={`form-input with-prefix ${errors.price ? "error" : ""}`}
                type="number"
                step="0.01"
                min="0"
                placeholder="0,00"
                value={price}
                onChange={(e) => this.handleChange("price", e.target.value)}
                onKeyDown={this.handleKeyDown}
              />
            </div>
            {errors.price && <span className="form-error">{errors.price}</span>}
          </div>

          {name && price && !isNaN(price) && parseFloat(price) > 0 && (
            <div className="preview-card">
              <span>📦 {name}</span>
              <span>
                {parseFloat(price).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} / un
              </span>
            </div>
          )}

          <div className="form-actions">
            <button className="btn-outline" onClick={onCancel}>
              Cancelar
            </button>
            <button className="btn-primary" onClick={this.handleSubmit}>
              ✅ Adicionar Item
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default AddItem;