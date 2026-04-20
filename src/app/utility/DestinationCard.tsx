import React from "react";
import "../../../app/styles/card.css";

interface DestinationCardProps {
  image: string;
  title: string;
  accentColor?: string;
  onClick: () => void;
}
const DestinationCard: React.FC<DestinationCardProps> = ({
  image,
  title,
  accentColor,
  onClick,
}) => {
  return (
    <div className="card-container" onClick={onClick}>
      <div className="card-wrapper" style={{ borderBottomColor: accentColor }}>
        <img src={image} alt={title} className="card-image" />
      </div>
      <h2 className="card-title">{title}</h2>
    </div>
  );
};
export default DestinationCard;
