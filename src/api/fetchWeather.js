export const fetchWeather = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=223a3713b30b2be431d1fc47623bcc32&units=metric`
  );

  if (!response.ok) {
    throw new Error("Error fetching weather");
  }

  return response.json();
};