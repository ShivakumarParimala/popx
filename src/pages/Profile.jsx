export default function Profile() {
  return (
    <div style={{
      background: "#f2f2f7",
      minHeight: "100vh",
      padding: 30,
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start"
    }}>
      <div style={{
        background: "white",
        width: 350,
        padding: 25,
        borderRadius: 16,
        boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
        marginTop: 50
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 20
        }}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
            alt="avatar"
            style={{
              width: 70,
              height: 70,
              borderRadius: "50%",
              marginRight: 15
            }}
          />
          <div>
            <h3 style={{ margin: 0 }}>Shiva Kumar</h3>
            <p style={{ margin: 0, color: "#777" }}>Shivakumare@mail.com</p>
          </div>
        </div>

        <hr style={{ margin: "20px 0" }} />

        <div>
          <h4 style={{ marginBottom: 8 }}>Company</h4>
          <p style={{ marginTop: 0, color: "#777" }}>ABC Pvt Ltd</p>

          <h4 style={{ marginTop: 20, marginBottom: 8 }}>Phone</h4>
          <p style={{ marginTop: 0, color: "#777" }}>+91 9876543210</p>

          <h4 style={{ marginTop: 20, marginBottom: 8 }}>Agency</h4>
          <p style={{ marginTop: 0, color: "#777" }}>No</p>
        </div>
      </div>
    </div>
  );
}
