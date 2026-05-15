import Hero from "./components/Hero";
import './App.css'

function App() {
  return (
    <>
     <div className="weather-container">
        <header>
        <h1 className="weather-head">
          MegamLive Weather
        </h1>
      </header>
      
      <main>
        <Hero/>
      </main>

      <footer>
        <p>&copy; 2026 MegamLive • Powered by OpenWeatherMap</p>
      </footer>
            </div>
            </>
  );
}

export default App;
