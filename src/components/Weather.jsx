import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchWeather } from "../api/fetchWeather";

const Weather = () => {
  const [city, setCity] = useState("Delhi");

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: false
  });

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🌦 Weather App</h2>

        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Enter city"
            onChange={(e) => setCity(e.target.value)}
            style={styles.input}
          />
          <button onClick={refetch} style={styles.button}>
            Search
          </button>
        </div>

        {isLoading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>Error fetching data</p>}

{data && (
  <div style={styles.result}>
    <h3>{data.name}</h3>

    <img
      src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
      alt="weather icon"
    />

    <p style={styles.temp}>{data.main.temp}°C</p>
    <p style={{ textTransform: "capitalize" }}>
      {data.weather[0].description}
    </p>
  </div>
)}
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #74ebd5, #9face6)"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "300px"
  },
  title: {
    marginBottom: "20px"
  },
  searchBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  button: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "8px",
    background: "#4facfe",
    color: "white",
    cursor: "pointer"
  },
  result: {
    marginTop: "15px"
  },
  temp: {
    fontSize: "28px",
    fontWeight: "bold"
  }
};

export default Weather;