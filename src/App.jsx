import { useState } from 'react';
import './App.css';
import Weather from './components/Weather';

function convertToFlag(countryCode) {
	const codePoints = countryCode
		.toUpperCase()
		.split('')
		.map((char) => 127397 + char.charCodeAt());
	return String.fromCodePoint(...codePoints);
}

function App() {
	const [location, setLocation] = useState('Lisbon');
	const [isLoading, setIsLoading] = useState(false);
	const [displayLocation, setDisplayLocation] = useState('');
	const [weather, setWeather] = useState({});

	async function handleFetchWeather() {
		try {
			setIsLoading(true);
			// 1) Getting location (geocoding)
			const geoRes = await fetch(
				`https://geocoding-api.open-meteo.com/v1/search?name=${location}`,
			);
			const geoData = await geoRes.json();
			console.log(geoData);

			if (!geoData.results) throw new Error('Location not found');

			const { latitude, longitude, timezone, name, country_code } =
				geoData.results.at(0);

			setDisplayLocation(`${name} ${convertToFlag(country_code)}`);

			// 2) Getting actual weather
			const weatherRes = await fetch(
				`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min`,
			);
			const weatherData = await weatherRes.json();
			setWeather(weatherData.daily);
		} catch (err) {
			console.err(err);
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<div className='app'>
			<h1>Classy Weather</h1>
			<div>
				<input
					type='text'
					placeholder='Search for location...'
					value={location}
					onChange={(e) => setLocation(e.target.value)}
				/>
			</div>
			<button onClick={handleFetchWeather}>Get weather</button>
			{isLoading && <p className='loader'>Loading...</p>}
			{!isLoading && weather.weathercode && (
				<Weather weather={weather} location={displayLocation} />
			)}
		</div>
	);
}

export default App;
