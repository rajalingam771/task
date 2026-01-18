import { fetchAlbums } from '../api';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

jest.mock('axios');
jest.mock('@react-native-async-storage/async-storage');
jest.mock('@react-native-community/netinfo');

describe('fetchAlbums', () => {
    it('fetches from API when online', async () => {
        // Mock NetInfo
        (NetInfo.fetch as jest.Mock).mockResolvedValue({ isConnected: true });
        // Mock Axios
        const mockData = { data: { results: [{ collectionId: 1, collectionName: 'Test' }] } };
        (axios.get as jest.Mock).mockResolvedValue(mockData);

        const result = await fetchAlbums();
        expect(result).toEqual(mockData.data.results);
        expect(AsyncStorage.setItem).toHaveBeenCalledWith('offline_albums', JSON.stringify(mockData.data.results));
    });

    it('fetches from Storage when offline', async () => {
        (NetInfo.fetch as jest.Mock).mockResolvedValue({ isConnected: false });
        const mockStored = JSON.stringify([{ collectionId: 1, collectionName: 'Stored' }]);
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(mockStored);

        const result = await fetchAlbums();
        expect(result).toEqual(JSON.parse(mockStored));
    });
});
