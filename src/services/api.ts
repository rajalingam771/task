import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { API_URL, STORAGE_KEY } from '../config/constants';
import { SearchResponse, Album } from '../types';

export const fetchAlbums = async (): Promise<Album[]> => {
    const netState = await NetInfo.fetch();

    if (netState.isConnected) {
        try {
            const response = await axios.get<SearchResponse>(API_URL);
            const albums = response.data.results;
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
            return albums;
        } catch (error) {
            console.error('Network request failed', error);
            // Fallback to offline if request failed despite being connected (e.g. server error)
            return loadOfflineAlbums();
        }
    } else {
        return loadOfflineAlbums();
    }
};

const loadOfflineAlbums = async (): Promise<Album[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        console.log("jsonValue---- offline calling", jsonValue);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to load offline data', e);
        return [];
    }
};
