function Card({ title, description, icon, children }) {
  return (
    <div className="card">
      {icon && <div className="card-icon">{icon}</div>}

      {title && <h3 className="card-title">{title}</h3>}

      {description && (
        <p className="card-description">{description}</p>
      )}

      {children && (
        <div className="card-content">{children}</div>
      )}
    </div>
  );
}

export default Card;