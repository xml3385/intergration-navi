interface WeatherData {
  temperature: number
  weatherText: string
  weatherIcon: string
  city: string
}

// 使用免费的天气API获取天气信息
export async function getWeatherInfo(): Promise<WeatherData | null> {
  try {
    // 使用高德天气API（免费版本）
    // 这里使用一个通用的城市（可以根据实际需要修改为具体城市）
    const city = '140525'

    const apiKey = 'd803e4f687a6e615388ea57b8ad38725'
    const response = await fetch(
      `https://restapi.amap.com/v3/weather/weatherInfo?city=${encodeURIComponent(city)}&key=${apiKey}`,
    )

    if (!response.ok) {
      throw new Error('Weather API request failed')
    }

    const data = await response.json()

    if (data.status === '1' && data.lives && data.lives.length > 0) {
      const weather = data.lives[0]
      return {
        temperature: parseInt(weather.temperature),
        weatherText: weather.weather,
        weatherIcon: getWeatherIcon(weather.weather),
        city: weather.city,
      }
    }
  } catch (error) {
    console.error('获取天气信息失败:', error)
    return null
  }
}

// 根据天气状况返回对应的图标
function getWeatherIcon(weather: string): string {
  const iconMap: { [key: string]: string } = {
    晴: '☀️',
    多云: '⛅',
    阴: '☁️',
    小雨: '🌦️',
    中雨: '🌧️',
    大雨: '⛈️',
    雪: '❄️',
    雾: '🌫️',
  }

  return iconMap[weather] || '🌡️'
}
