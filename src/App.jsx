import './App.css'

function App() {
  return (
    <div className="weather-app">
      <div className="weather-card">
        <h1 className="app-title">Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            className="search-input"
          />
          <button className="search-btn">Search</button>
        </div>

        <div className="weather-info">
          <h2 className="city-name">Delhi</h2>
          <p className="temperature">28°C</p>
          <p className="description">Mostly Cloudy</p>
        </div>
      </div>
    </div>
  )
}

export default App