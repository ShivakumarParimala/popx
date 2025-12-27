export default function Button({ text, onClick }) {
  return (
    <button onClick={onClick} style={{
      background:"#7b2ff7",
      padding:"14px",
      borderRadius:10,
      color:"white",
      border:"none",
      width:"100%"
    }}>{text}</button>
  );
}
