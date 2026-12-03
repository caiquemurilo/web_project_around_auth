// Container base reutilizável para os modais internos (formulários e visualização de imagem)
export default function Popup(props) {
  const { onClose, title, children } = props;
  return (
    <div className="popup">
      {/* Se não receber title, assume que é o popup de imagem (sem fundo branco
      e sem padding) */}
      <div
        className={`popup__content ${
          !title ? "popup__content_content_image" : ""
        }`}
      >
        <button
          aria-label="Fechar pop-up"
          className="popup__close"
          type="button"
          onClick={onClose}
        ></button>
        {/* Renderiza o título apenas quando fornecido (ex: EditProfile, NewCard) */}
        {title && <h3 className="popup__title">{title}</h3>}
        {/* Conteúdo específico de cada modal (formulário ou ImagePopup) */}
        {children}
      </div>
    </div>
  );
}
