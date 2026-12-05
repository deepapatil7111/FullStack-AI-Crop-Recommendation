
import { useEffect, useState } from "react";
import {
  CloudSun,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  Wind,
  Droplets,
  MapPin,
  Search,
  RefreshCw,
  Thermometer,
  Sunrise,
  Sunset
} from "lucide-react";

const getWeatherInfo = (code) => {
  if (code === 0) return { text: "Clear Sky", icon: Sun };
  if ([1, 2].includes(code)) return { text: "Partly Cloudy", icon: CloudSun };
  if (code === 3) return { text: "Overcast", icon: Cloud };
  if ([45, 48].includes(code)) return { text: "Foggy", icon: Cloud };

  if ([51, 53, 55, 56, 57].includes(code))
    return { text: "Drizzle", icon: CloudDrizzle };

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { text: "Rainy", icon: CloudRain };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { text: "Snowy", icon: CloudSnow };

  if ([95, 96, 99].includes(code))
    return { text: "Thunderstorm", icon: CloudLightning };

  return { text: "Weather Available", icon: CloudSun };
};

function WeatherCard({ onWeatherUpdate }) {
  const [weather, setWeather] = useState(null);
  const [locationName, setLocationName] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  // FETCH LIVE WEATHER
  const fetchWeather = async (latitude, longitude, placeName) => {
    try {
      setLoading(true);
      setError("");

      const url = new URL("https://api.open-meteo.com/v1/forecast");

      url.search = new URLSearchParams({
        latitude,
        longitude,
        current: [
          "temperature_2m",
          "relative_humidity_2m",
          "apparent_temperature",
          "precipitation",
          "weather_code",
          "wind_speed_10m"
        ].join(","),
        daily: [
          "weather_code",
          "temperature_2m_max",
          "temperature_2m_min",
          "precipitation_probability_max",
          "sunrise",
          "sunset"
        ].join(","),
        timezone: "auto",
        forecast_days: "1"
      }).toString();

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Weather service is unavailable.");
      }

      const data = await response.json();

      setWeather(data);
      setLocationName(placeName);

      // SEND WEATHER DATA TO DASHBOARD
      onWeatherUpdate?.({
        temperature: Math.round(data.current.temperature_2m),
        condition: getWeatherInfo(data.current.weather_code).text,
        location: placeName
      });

      setLastUpdated(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      );

    } catch (err) {
      setError("Unable to load weather. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // GET CURRENT LOCATION
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLoading(false);
      setError(
        "Location is not supported by your browser. Search for a city instead."
      );
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather(
          position.coords.latitude,
          position.coords.longitude,
          "Your current location"
        );
      },
      () => {
        setLoading(false);
        setError(
          "Location permission was not available. Please search for your city."
        );
      },
      {
        enableHighAccuracy: false,
        timeout: 10000
      }
    );
  };

  // SEARCH WEATHER BY CITY
  const searchCity = async (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    try {
      setLoading(true);
      setError("");

      const geoUrl = new URL(
        "https://geocoding-api.open-meteo.com/v1/search"
      );

      geoUrl.search = new URLSearchParams({
        name: city.trim(),
        count: "1",
        language: "en",
        format: "json"
      }).toString();

      const response = await fetch(geoUrl);

      if (!response.ok) {
        throw new Error("Location search failed.");
      }

      const result = await response.json();

      if (!result.results || result.results.length === 0) {
        throw new Error("City not found. Try another city name.");
      }

      const place = result.results[0];

      const fullName = [
        place.name,
        place.admin1,
        place.country
      ]
        .filter(Boolean)
        .join(", ");

      await fetchWeather(
        place.latitude,
        place.longitude,
        fullName
      );

    } catch (err) {
      setLoading(false);
      setError(err.message || "Unable to find this location.");
    }
  };

  // LOAD WEATHER WHEN COMPONENT OPENS
  useEffect(() => {
    getCurrentLocation();
  }, []);

  const current = weather?.current;
  const daily = weather?.daily;

  const condition = current
    ? getWeatherInfo(current.weather_code)
    : getWeatherInfo(2);

  const WeatherIcon = condition.icon;

  return (
    <section
      id="dashboard-weather"
      className="agro-weather-card"
    >

      {/* HEADER */}
      <div className="agro-weather-header">
        <div>
          <span className="agro-weather-eyebrow">
            <CloudSun size={15} />
            LIVE WEATHER
          </span>

          <h2>Weather Insights</h2>

          <p>
            Stay updated with your local farming weather.
          </p>
        </div>

        <button
          className="agro-weather-refresh"
          onClick={getCurrentLocation}
          disabled={loading}
          title="Refresh current location weather"
        >
          <RefreshCw
            size={17}
            className={loading ? "weather-spinning" : ""}
          />
        </button>
      </div>

      {/* CITY SEARCH */}
      <form
        className="agro-weather-search"
        onSubmit={searchCity}
      >
        <MapPin size={17} />

        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading || !city.trim()}
        >
          <Search size={17} />
          Search
        </button>
      </form>

      {/* LOADING */}
      {loading && (
        <div className="agro-weather-loading">
          <RefreshCw
            size={28}
            className="weather-spinning"
          />
          <p>Fetching live weather information...</p>
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="agro-weather-error">
          <CloudSun size={28} />

          <p>{error}</p>

          <button onClick={getCurrentLocation}>
            Try current location
          </button>
        </div>
      )}

      {/* WEATHER DETAILS */}
      {!loading && !error && current && daily && (
        <>
          {/* CURRENT WEATHER */}
          <div className="agro-weather-main">

            <div className="agro-weather-location">
              <MapPin size={15} />
              <span>{locationName}</span>
            </div>

            <div className="agro-weather-current">

              <div className="agro-weather-temperature">
                <h1>
                  {Math.round(current.temperature_2m)}
                  <sup>°C</sup>
                </h1>

                <p>{condition.text}</p>

                <span>
                  Feels like{" "}
                  {Math.round(current.apparent_temperature)}°C
                </span>
              </div>

              <div className="agro-weather-big-icon">
                <WeatherIcon
                  size={85}
                  strokeWidth={1.4}
                />
              </div>

            </div>
          </div>

          {/* WEATHER METRICS */}
          <div className="agro-weather-metrics">

            <div className="agro-weather-metric">
              <div className="weather-metric-icon humidity">
                <Droplets size={19} />
              </div>

              <div>
                <span>Humidity</span>
                <strong>
                  {current.relative_humidity_2m}%
                </strong>
              </div>
            </div>

            <div className="agro-weather-metric">
              <div className="weather-metric-icon wind">
                <Wind size={19} />
              </div>

              <div>
                <span>Wind Speed</span>
                <strong>
                  {current.wind_speed_10m} km/h
                </strong>
              </div>
            </div>

            <div className="agro-weather-metric">
              <div className="weather-metric-icon rain">
                <CloudRain size={19} />
              </div>

              <div>
                <span>Rainfall</span>
                <strong>
                  {current.precipitation} mm
                </strong>
              </div>
            </div>

            <div className="agro-weather-metric">
              <div className="weather-metric-icon temperature">
                <Thermometer size={19} />
              </div>

              <div>
                <span>Rain Chance</span>
                <strong>
                  {daily.precipitation_probability_max?.[0] ?? "--"}%
                </strong>
              </div>
            </div>

          </div>

          {/* TODAY'S FORECAST */}
          <div className="agro-weather-forecast">

            <div className="agro-forecast-heading">
              <h3>Today's Forecast</h3>
              <span>Daily overview</span>
            </div>

            <div className="agro-forecast-content">

              <div className="agro-forecast-condition">
                {(() => {
                  const ForecastIcon = getWeatherInfo(
                    daily.weather_code[0]
                  ).icon;

                  return <ForecastIcon size={30} />;
                })()}

                <span>
                  {getWeatherInfo(daily.weather_code[0]).text}
                </span>
              </div>

              <div className="agro-forecast-temperature">
                <strong>
                  {Math.round(daily.temperature_2m_max[0])}°
                </strong>

                <span>
                  / {Math.round(daily.temperature_2m_min[0])}°C
                </span>
              </div>

            </div>

            {/* SUNRISE AND SUNSET */}
            <div className="agro-sun-times">

              <div>
                <Sunrise size={17} />
                <span>Sunrise</span>

                <strong>
                  {new Date(
                    daily.sunrise[0]
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </strong>
              </div>

              <div>
                <Sunset size={17} />
                <span>Sunset</span>

                <strong>
                  {new Date(
                    daily.sunset[0]
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </strong>
              </div>

            </div>
          </div>

          {/* FOOTER */}
          <div className="agro-weather-footer">

            <span>
              <span className="weather-live-dot" />
              Live weather data
            </span>

            <span>
              Updated at {lastUpdated}
            </span>

          </div>
        </>
      )}

    </section>
  );
}

export default WeatherCard;
