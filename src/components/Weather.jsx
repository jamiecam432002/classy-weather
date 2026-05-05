import Day from './Day';

export default function Weather({
	weather: {
		temperature_2m_max: max,
		temperature_2m_min: min,
		time: dates,
		weathercode: codes,
	},
	location,
}) {
	console.log(max);
	console.log(min);

	return (
		<div>
			<h2>Weather {location}</h2>
			<ul className='weather'>
				{dates.map((date, i) => (
					<Day
						max={max.at(i)}
						min={min.at(i)}
						date={date}
						code={codes.at(i)}
						key={date}
						isToday={i === 0}
					/>
				))}
			</ul>
		</div>
	);
}
