const Card = ({ className = "", imgUrl, altText, title, description }) => {
  return (
    <div className={`card ${className}`.trim()}>
      <img className="inner-card-image" src={imgUrl} alt={altText} />
      <div className="inner-card-content">
        <p className="inner-card-title">{title}</p>
        <p className="inner-card-description">{description}</p>
      </div>
    </div>
  );
};

export default Card;
