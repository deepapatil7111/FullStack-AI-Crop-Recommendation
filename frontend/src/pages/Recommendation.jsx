
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, ArrowLeft, Sprout, Trophy } from "lucide-react";
import axios from "axios";

function Recommendation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: ""
  });

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setRecommendations([]);

    try {
      const response = await axios.post(
        "/api/recommendations/predict",
        formData
      );

      if (response.data.success) {
        setRecommendations(response.data.recommendations);
      } else {
        setError(response.data.message || "Prediction failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to the AI prediction service."
      );
    } finally {
      setLoading(false);
    }
  };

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
          <span>SMART FARMING WITH AI</span>
          <h1>AI Crop Recommendation 🌱</h1>
          <p>
            Enter your soil and weather details to discover
            the three most suitable crops for your farmland.
          </p>
        </div>

        <form
          className="recommendation-form"
          onSubmit={handleSubmit}
        >
          <div className="form-section-title">
            <Sprout size={22} />
            <div>
              <h2>Soil Information</h2>
              <p>Enter your soil nutrient values.</p>
            </div>
          </div>

          <div className="recommendation-grid">
            <label>
              Nitrogen (N)
              <input type="number" name="nitrogen"
                value={formData.nitrogen}
                onChange={handleChange}
                placeholder="Example: 90" min="0" required />
            </label>

            <label>
              Phosphorus (P)
              <input type="number" name="phosphorus"
                value={formData.phosphorus}
                onChange={handleChange}
                placeholder="Example: 42" min="0" required />
            </label>

            <label>
              Potassium (K)
              <input type="number" name="potassium"
                value={formData.potassium}
                onChange={handleChange}
                placeholder="Example: 43" min="0" required />
            </label>

            <label>
              Soil pH
              <input type="number" name="ph"
                value={formData.ph}
                onChange={handleChange}
                placeholder="Example: 6.5"
                min="0" max="14" step="0.1" required />
            </label>
          </div>

          <div className="form-section-title weather-title">
            <Sprout size={22} />
            <div>
              <h2>Weather Information</h2>
              <p>Enter the weather conditions for your farmland.</p>
            </div>
          </div>

          <div className="recommendation-grid">
            <label>
              Temperature (°C)
              <input type="number" name="temperature"
                value={formData.temperature}
                onChange={handleChange}
                placeholder="Example: 25" step="0.1" required />
            </label>

            <label>
              Humidity (%)
              <input type="number" name="humidity"
                value={formData.humidity}
                onChange={handleChange}
                placeholder="Example: 80"
                min="0" max="100" step="0.1" required />
            </label>

            <label>
              Expected Seasonal Rainfall (mm)
              <input type="number" name="rainfall"
                value={formData.rainfall}
                onChange={handleChange}
                placeholder="Example: 200"
                min="0" step="0.1" required />
            </label>
          </div>

          <button
            type="submit"
            className="recommendation-submit"
            disabled={loading}
          >
            {loading ? "Analyzing Soil..." : "Get Top 3 Crop Recommendations"}
          </button>
        </form>

        {error && (
          <div className="recommendation-error">
            {error}
          </div>
        )}

        {recommendations.length > 0 && (
          <section className="recommendation-results">
            <div className="form-section-title">
              <Trophy size={25} />
              <div>
                <h2>Your AI Crop Recommendations</h2>
                <p>Top 3 predictions from the Random Forest model.</p>
              </div>
            </div>

            <div className="recommendation-grid">
              {recommendations.map((item, index) => (
                <div
                  className="recommendation-result-card"
                  key={item.crop}
                >
                  <span>Rank #{index + 1}</span>
                  <h2>{item.crop}</h2>
                  <p>
                    Model confidence: <strong>{item.confidence}%</strong>
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Recommendation;
