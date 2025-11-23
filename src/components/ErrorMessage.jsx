export default function ErrorMessage({ message, msg }) {
  const text = message ?? msg ?? "";
  return <p className="error">{text}</p>;
}
