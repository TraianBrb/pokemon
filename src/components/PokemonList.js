import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import PokemonContext from "../contexts/PokemonContext";

function getIdFromUrl(url = "") {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

export default function PokemonList() {
  const {
    pokemons,
    isLoading,
    error,
    currentPage,
    totalPages,
    goToNextPage,
    goToPreviousPage,
  } = useContext(PokemonContext);
  const navigate = useNavigate();

  if (error) return <div>Error: {error.message}</div>;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#2c3e50",
          marginBottom: "20px",
          textTransform: "capitalize",
        }}
      >
        Pokemon List
      </h2>

      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "18px",
          color: "#7f8c8d",
        }}
      >
        Page {currentPage} of {totalPages}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
          style={{
            padding: "10px 20px",
            backgroundColor: currentPage === 1 ? "#bdc3c7" : "#3498db",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
            fontSize: "16px",
            transition: "background-color 0.3s",
          }}
        >
          Previous
        </button>
        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          style={{
            padding: "10px 20px",
            backgroundColor: currentPage === totalPages ? "#bdc3c7" : "#3498db",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: currentPage === totalPages ? "not-allowed" : "pointer",
            fontSize: "16px",
            transition: "background-color 0.3s",
          }}
        >
          Next
        </button>
      </div>

      {isLoading ? (
        <div
          style={{ textAlign: "center", fontSize: "18px", color: "#7f8c8d" }}
        >
          Loading...
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "15px",
            listStyle: "none",
            padding: 0,
          }}
        >
          {pokemons.map((p) => {
            const id = getIdFromUrl(p.url);
            return (
              <div
                key={p.name}
                onClick={() => navigate(`/pokemons/${id}`)}
                style={{
                  backgroundColor: "#f8f9fa",
                  border: "1px solid #e9ecef",
                  borderRadius: "8px",
                  padding: "15px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  textAlign: "center",
                  textTransform: "capitalize",
                  fontSize: "16px",
                  fontWeight: "500",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#e3f2fd";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#f8f9fa";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
                }}
              >
                {p.name}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
