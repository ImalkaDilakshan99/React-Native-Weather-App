import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WeatherData } from '../../utils/types';
import { weatherCodeMap, labels } from '../../utils/constants';

interface Props {
    city: string;
    data: WeatherData;
}

export const WeatherDetails = ({ city, data }: Props) => {
    const weather = weatherCodeMap[data.current_weather.weathercode] || { icon: '❓', desc: 'Unknown' };

    return (
        <View style={styles.card}>
            <Text style={styles.title}>{labels.en.weatherIn} {city}</Text>
            <Text style={styles.icon}>{weather.icon}</Text>
            <Text style={styles.description}>{weather.desc}</Text>
            
            <View style={styles.infoRow}>
                <Text style={styles.label}>{labels.en.temperature}:</Text>
                <Text style={styles.value}>{data.current_weather.temperature}°C</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.label}>{labels.en.wind}:</Text>
                <Text style={styles.value}>{data.current_weather.windspeed} km/h</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.label}>{labels.en.sunrise}:</Text>
                <Text style={styles.value}>{data.daily.sunrise[0].split('T')[1]}</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.label}>{labels.en.sunset}:</Text>
                <Text style={styles.value}>{data.daily.sunset[0].split('T')[1]}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 20,
        margin: 20,
        elevation: 5,
    },
    title: { fontSize: 24, fontWeight: 'bold' },
    icon: { fontSize: 72, marginVertical: 10 },
    description: { fontSize: 18, color: 'gray', marginBottom: 20 ,fontWeight:'bold'},
    infoRow: { flexDirection: 'row', justifyContent: 'space-evenly', width: '100%', paddingVertical: 5 },
    label: { fontSize: 16, fontWeight: '600' },
    value: { fontSize: 16 },
});