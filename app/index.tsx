import React, { useState, useEffect } from 'react';
import { ScrollView, ActivityIndicator, StyleSheet, Text } from 'react-native';
import axios from 'axios';
import { CityPicker } from '../components/ui/CityPicker';
import { WeatherDetails } from '../components/ui/WeatherDetails';
import { cityCoordinates } from '../utils/constants';
import { WeatherData } from '../utils/types';

export default function WeatherApp() {
    const [city, setCity] = useState('Anuradhapura');
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchWeather = async () => {
        try {
            setLoading(true);
            const today = new Date().toISOString().split('T')[0];
            const { lat, lon } = cityCoordinates[city];
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=sunrise,sunset&timezone=Asia%2FColombo&start_date=${today}&end_date=${today}`;
            
            const { data } = await axios.get<WeatherData>(url);
            setWeather(data);
        } catch (error) {
            console.error('Error fetching weather data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather();
    }, [city]);

    return (
        <ScrollView contentContainerStyle={styles.container}>

            <Text style={styles.topic}>Sri Lanka Weather App</Text>

            <CityPicker selectedCity={city} onCityChange={setCity} />
            
            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 50 }} />
            ) : (
                weather && <WeatherDetails city={city} data={weather} />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, paddingTop: 50, backgroundColor: '#b9e4efff' },

    topic:{
        fontSize:24,
        color:'#2a36e9ff',
        fontWeight:'bold',
        textAlign:'center',
        marginBottom:20,
    }
});