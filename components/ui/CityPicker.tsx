import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { cityCoordinates } from '../../utils/constants';

interface Props {
    selectedCity: string;
    onCityChange: (city: string) => void;
}

export const CityPicker = ({ selectedCity, onCityChange }: Props) => {
    return (
        <View style={styles.container}>
            <Picker
                selectedValue={selectedCity}
                onValueChange={(itemValue) => onCityChange(itemValue)}
            >
                {Object.keys(cityCoordinates).map((city) => (
                    <Picker.Item key={city} label={city} value={city} />
                ))}
            </Picker>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        margin: 20,
        overflow: 'hidden',
    },
});