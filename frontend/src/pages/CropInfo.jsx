
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf, ArrowLeft, Droplets, Calendar, Sprout,
  Search, Sun, FlaskConical, CloudRain, RefreshCw,
  Flower2, TreeDeciduous, Wheat, Sparkles, BookOpen,
  ChevronRight, CloudSun, Wind, Filter, X
} from "lucide-react";
import axios from "axios";

const cropThemes = [
  { color: "green", icon: "🌿", label: "Nature's Choice" },
  { color: "orange", icon: "🌻", label: "Golden Harvest" },
  { color: "blue", icon: "💧", label: "Water Friendly" },
  { color: "purple", icon: "🌸", label: "Special Variety" },
  { color: "pink", icon: "🌺", label: "Beautiful Blooms" },
  { color: "yellow", icon: "🌾", label: "Rich Harvest" }
];

function CropInfo() {
  const navigate = useNavigate();

  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const fetchCrops = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get("/api/crops");
      setCrops(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError("Unable to load crop information. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  const filters = useMemo(() => {
    const seasons = [...new Set(
      crops.map(crop => crop.season).filter(Boolean)
    )];
    return ["All", ...seasons];
  }, [crops]);

  const filteredCrops = useMemo(() => {
    return crops.filter(crop => {
      const matchesSearch =
        `${crop.name || ""} ${crop.scientificName || ""} ${crop.season || ""}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || crop.season === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [crops, search, activeFilter]);

  return (
    <div className="agro-crop-page">

      {/* NAVBAR */}
      <nav className="agro-crop-nav">
        <div className="agro-crop-brand">
          <div className="agro-brand-symbol">
            <Leaf size={25} />
          </div>
          <div>
            <h2>Agro<span>Smart</span></h2>
            <small>GROW WITH INTELLIGENCE</small>
          </div>
        </div>

        <div className="agro-nav-center">
          <span className="agro-nav-active">
            <BookOpen size={16} /> Crop Library
          </span>
        </div>

        <button
          className="agro-nav-back"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={17} />
          Dashboard
        </button>
      </nav>

      {/* HERO */}
      <section className="agro-crop-hero">
        <div className="agro-hero-orb agro-orb-one"></div>
        <div className="agro-hero-orb agro-orb-two"></div>

        <div className="agro-hero-inner">
          <div className="agro-hero-left">
            <div className="agro-hero-badge">
              <Sparkles size={14} />
              YOUR DIGITAL FARMING ENCYCLOPEDIA
            </div>

            <h1>
              Every Crop Has
              <br />
              A <span>Story To Grow.</span>
            </h1>

            <p>
              Discover the science behind successful farming.
              Explore crop varieties, understand their needs and
              make every growing season count.
            </p>

            <div className="agro-hero-buttons">
              <button
                onClick={() => document.getElementById("crop-collection")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Crops <ChevronRight size={18} />
              </button>
              <div className="agro-hero-trust">
                <div className="agro-trust-icon"><Sprout size={17} /></div>
                <span>Knowledge for smarter farming</span>
              </div>
            </div>
          </div>

          <div className="agro-hero-art">
            <div className="agro-art-circle">
              <div className="agro-art-inner">
                <Sprout size={115} strokeWidth={1.2} />
              </div>
            </div>
            <div className="agro-art-float agro-art-float-a">
              <span>🌾</span>
              <div><strong>Healthy crops</strong><small>Better harvests</small></div>
            </div>
            <div className="agro-art-float agro-art-float-b">
              <Sun size={24} />
              <div><strong>Grow naturally</strong><small>Farm sustainably</small></div>
            </div>
            <span className="agro-art-leaf leaf-a">🍃</span>
            <span className="agro-art-leaf leaf-b">🌻</span>
          </div>
        </div>

        {/* Stats */}
        <div className="agro-hero-stats">
          <div className="agro-stat-item">
            <div className="agro-stat-icon"><Sprout size={21} /></div>
            <div><strong>{crops.length}</strong><span>Crop varieties</span></div>
          </div>
          <div className="agro-stat-item">
            <div className="agro-stat-icon"><Calendar size={21} /></div>
            <div><strong>{filters.length > 0 ? filters.length - 1 : 0}</strong><span>Growing seasons</span></div>
          </div>
          <div className="agro-stat-item">
            <div className="agro-stat-icon"><Droplets size={21} /></div>
            <div><strong>Smart</strong><span>Water knowledge</span></div>
          </div>
          <div className="agro-stat-item">
            <div className="agro-stat-icon"><Leaf size={21} /></div>
            <div><strong>Green</strong><span>Sustainable farming</span></div>
          </div>
        </div>
      </section>

      {/* MAIN COLLECTION */}
      <main className="agro-crop-main" id="crop-collection">

        <div className="agro-section-heading">
          <div>
            <span className="agro-eyebrow">THE FARMER'S KNOWLEDGE HUB</span>
            <h2>Explore the <span>Crop Library</span></h2>
            <p>Everything you need to know before planting your next crop.</p>
          </div>
          <div className="agro-collection-count">
            <Wheat size={20} />
            <span>{filteredCrops.length} crops found</span>
          </div>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="agro-crop-controls">
          <div className="agro-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search by crop name, scientific name or season..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                <X size={17} />
              </button>
            )}
          </div>

          <div className="agro-filter-label">
            <Filter size={16} /> Season:
          </div>

          <div className="agro-filter-list">
            {filters.map(filter => (
              <button
                key={filter}
                className={activeFilter === filter ? "selected" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="agro-crop-state">
            <RefreshCw className="agro-spin" size={36} />
            <h3>Growing your crop library...</h3>
            <p>Fetching the latest crop information.</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="agro-crop-state">
            <span className="agro-state-emoji">⚠️</span>
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="agro-retry" onClick={fetchCrops}>
              <RefreshCw size={16} /> Try Again
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && crops.length === 0 && (
          <div className="agro-crop-state">
            <span className="agro-state-emoji">🌱</span>
            <h3>Your crop library is waiting to grow!</h3>
            <p>Add crop information to your database to display it here.</p>
          </div>
        )}

        {/* NO RESULTS */}
        {!loading && !error && crops.length > 0 && filteredCrops.length === 0 && (
          <div className="agro-crop-state">
            <Search size={38} />
            <h3>No crops match your search</h3>
            <p>Try another name or choose a different season.</p>
            <button
              className="agro-retry"
              onClick={() => { setSearch(""); setActiveFilter("All"); }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* CROP CARDS */}
        {!loading && !error && filteredCrops.length > 0 && (
          <div className="agro-crop-grid">
            {filteredCrops.map((crop, index) => {
              const theme = cropThemes[index % cropThemes.length];

              return (
                <article
                  className={`agro-crop-card theme-${theme.color}`}
                  key={crop._id}
                >
                  <div className="agro-card-visual">
                    <div className="agro-card-pattern"></div>
                    <div className="agro-card-number">
                      NO. {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="agro-card-emoji">{theme.icon}</div>
                    <div className="agro-card-label">{theme.label}</div>
                  </div>

                  <div className="agro-card-content">
                    <div className="agro-card-title-row">
                      <div>
                        <h3>{crop.name}</h3>
                        <p className="agro-scientific">
                          {crop.scientificName || "Scientific name unavailable"}
                        </p>
                      </div>
                      <div className="agro-card-leaf"><Leaf size={19} /></div>
                    </div>

                    <p className="agro-card-description">
                      {crop.description || "Discover the growing requirements of this crop and plan your farming activities wisely."}
                    </p>

                    <div className="agro-card-info">
                      <div className="agro-info-row">
                        <div className="agro-info-icon season-icon"><Calendar size={17} /></div>
                        <div><small>GROWING SEASON</small><strong>{crop.season || "Not specified"}</strong></div>
                      </div>

                      <div className="agro-info-row">
                        <div className="agro-info-icon soil-icon"><FlaskConical size={17} /></div>
                        <div><small>SOIL REQUIREMENT</small><strong>{crop.soilType || "Not specified"}</strong></div>
                      </div>

                      <div className="agro-info-row">
                        <div className="agro-info-icon water-icon"><Droplets size={17} /></div>
                        <div><small>WATER REQUIREMENT</small><strong>{crop.waterRequirement || "Not specified"}</strong></div>
                      </div>
                    </div>

                    <div className="agro-card-bottom">
                      <span><Leaf size={15} /> AgroSmart Crop Guide</span>
                      <span className="agro-card-arrow"><ChevronRight size={19} /></span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* BOTTOM BANNER */}
      <section className="agro-crop-bottom-banner">
        <div className="agro-banner-decoration">🌱</div>
        <div>
          <span>GROW MORE. WASTE LESS.</span>
          <h2>Smart farming starts with knowledge.</h2>
          <p>Make informed decisions and build a better tomorrow for agriculture.</p>
        </div>
        <div className="agro-banner-icon"><TreeDeciduous size={76} /></div>
      </section>

      <footer className="agro-crop-footer">
        <div className="agro-footer-brand"><Leaf size={18} /> AgroSmart</div>
        <p>Growing a smarter and greener agricultural future.</p>
        <span>Made for farmers 🌾</span>
      </footer>

    </div>
  );
}

export default CropInfo;
