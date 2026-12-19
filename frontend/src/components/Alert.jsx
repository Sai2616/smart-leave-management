import "./Alert.css";

function Alert({ message, type = "success" }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`alert ${type}`} role="alert">
      {message}
    </div>
  );
}

export default Alert;