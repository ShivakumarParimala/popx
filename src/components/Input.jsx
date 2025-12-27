export default function Input({ label, type="text", placeholder, value, onChange }) {
  return (
    <div style={{ marginBottom: 15 }}>
      <label>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          width:"100%",
          padding:12,
          borderRadius:10,
          border:"1px solid #ccc",
          fontSize:15
        }}
      />
    </div>
  );
}
