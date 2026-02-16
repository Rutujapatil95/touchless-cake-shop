import { useMic } from "../contexts/MicContext";
import CakeCard from "../Components/CakeCard";
import { useNavigate } from "react-router-dom";

export default function SearchResults() {
  const { searchResults } = useMic();
  const navigate = useNavigate();

  if (!searchResults) {
    return (
      <div className="page" style={{ textAlign: "center", paddingTop: "50px" }}>
        <h2>❌ No Results</h2>
        <p>Please say a cake flavor to search</p>
        <button onClick={() => navigate("/")} style={{ marginTop: "20px" }}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <h2>🔍 {searchResults.flavor} Cakes</h2>
        <p>Found {searchResults.cakes.length} options</p>
      </div>

      <div
        className="cake-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {searchResults.cakes.map((cake) => (
          <div
            key={cake.id}
            onClick={() => navigate(`/cake/${cake.id}`)}
            style={{
              cursor: "pointer",
              border: "2px solid #ddd",
              borderRadius: "12px",
              padding: "15px",
              textAlign: "center",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
              e.currentTarget.style.transform = "translateY(-5px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <img
              src={cake.image}
              alt={cake.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            />
            <h3 style={{ margin: "10px 0" }}>{cake.name}</h3>
            <p style={{ color: "#666", fontSize: "14px" }}>
              {cake.description}
            </p>
            <p style={{ fontSize: "14px", color: "#999" }}>{cake.weight}</p>
            <div style={{ marginTop: "15px" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#ff6b6b",
                }}
              >
                ₹ {cake.price}
              </span>
            </div>
            <button
              style={{
                marginTop: "10px",
                padding: "8px 16px",
                backgroundColor: "#ff6b6b",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/cake/${cake.id}`);
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
