import successIcon from "../../images/success-icon.svg";
import failIcon from "../../images/fail-icon.svg";

// Modal global de feedback (sucesso/erro) para ações de autenticação.
// Reutiliza as classes do popup.css diretamente para manter o layout centralizado sem conflitar com a lógica de !title do Popup.jsx.

export default function InfoTooltip({ isOpen, onClose, isSuccess }) {
  // Evita renderizar o modal no DOM enquanto estiver fechado
  if (!isOpen) return null;

  return (
    <div className="popup">
      <div className="popup__content popup__content_type_tooltip">
        <button
          aria-label="Fechar pop-up"
          className="popup__close popup__close_type_tooltip"
          type="button"
          onClick={onClose}
        />
        <img
          className="popup__tooltip-icon"
          src={isSuccess ? successIcon : failIcon}
          alt={isSuccess ? "Sucesso" : "Erro"}
        />
        <h3 className="popup__tooltip-message">
          {isSuccess
            ? "Vitória! Você conseguiu se registrar."
            : "Ops, algo saiu errado! Por favor, tente novamente."}
        </h3>
      </div>
    </div>
  );
}
