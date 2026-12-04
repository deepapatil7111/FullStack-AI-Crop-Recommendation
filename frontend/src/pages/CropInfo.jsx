
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, ArrowLeft, Droplets, Calendar, Sprout } from "lucide-react";
import axios from "axios";

function CropInfo() {
  const navigate = useNavigate();

  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const response = await axios.get("/api/crops");
        setCrops(response.data);
      } catch (err) {
        setError("Unable to load crop information. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCrops();
  }, []);

  return (
    <div className="recommendation-page">
      <header className="recommendation-header">
        <div className="recommendation-brand">
          <Leaf size={27} />
          <span>AgroSmart</span>
        </div>

        <button onClick={() => navigate("/dashboard")}>
          <ArrowLeft size={17} /> Dashboard
        </button>
      </header>

      <main className="recommendation-container">
        <div className="recommendation-heading">
          <span>AGRICULTURE KNOWLEDGE</span>
          <h1>Crop Information 🌾</h1>
          <p>
            Explore useful information about different crops,
            their growing seasons and farming requirements.
          </p>
        </div>

        {loading && <p>Loading crop information...</p>}

        {error && <p className="recommendation-error">{error}</p>}

        {!loading && !error && crops.length === 0 && (
          <p>No crops found. Add crop information to your database.</p>
        )}

        <div className="crop-info-grid">
          {crops.map((crop) => (
            <div className="crop-info-card" key={crop._id}>
              <div className="crop-info-icon">
                <Sprout size={30} />
              </div>

              <h2>{crop.name}</h2>

              <p className="crop-scientific-name">
                {crop.scientificName || "Scientific name not available"}
              </p>

              <p>{crop.description || "No description available."}</p>

              <div className="crop-info-detail">
                <Calendar size={17} />
                <span>Season: {crop.season || "Not specified"}</span>
              </div>

              <div className="crop-info-detail">
                <Sprout size={17} />
                <span>Soil: {crop.soilType || "Not specified"}</span>
              </div>

              <div className="crop-info-detail">
                <Droplets size={17} />
                <span>Water: {crop.waterRequirement || "Not specified"}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default CropInfo;
