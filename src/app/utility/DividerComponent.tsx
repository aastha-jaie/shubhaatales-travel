import "../../../app/styles/divider.css";

interface DividerComponentProps {
  text?: string;
}
const DividerComponent: React.FC<DividerComponentProps> = ({ text }) => {
  return (
    <div className="divider">
      <span>{text}</span>
    </div>
  );
};
export default DividerComponent;
