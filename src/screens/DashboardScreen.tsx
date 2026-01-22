import React, { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator, StatusBar, useWindowDimensions } from 'react-native';
import styled from 'styled-components/native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { fetchAlbums } from '../services/api';
import { Album } from '../types';
import { AlbumCard } from '../components/AlbumCard';
import { theme } from '../config/theme';
import { RootStackParamList } from '../types/navigation';

type DashboardScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;

const Container = styled.View`
  flex: 1;
  background-color: ${theme.colors.background};
  padding: ${theme.spacing.m}px;
`;

const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${theme.colors.background};
`;

export const DashboardScreen = () => {
    const [albums, setAlbums] = useState<Album[]>([]);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation<DashboardScreenNavigationProp>();
    const { width } = useWindowDimensions();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const data = await fetchAlbums();
            console.log("data----", data);

            setAlbums(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: { item: Album }) => (
        <AlbumCard
            album={item}
            onPress={() => navigation.navigate('AlbumDetails', { album: item })}
        />
    );

    // Simple responsive Grid: 1 column on phone, 2 on tablet/landscape
    const numColumns = width > 600 ? 2 : 1;

    if (loading) {
        return (
            <LoadingContainer>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </LoadingContainer>
        );
    }

    return (
        <Container>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
            <FlatList
                key={numColumns} // Force re-render when changing columns
                data={albums}
                renderItem={renderItem}
                keyExtractor={(item, index) => item.collectionId ? `${item.collectionId}-${index}` : index.toString()}
                contentContainerStyle={{ paddingBottom: theme.spacing.xl }}
                numColumns={numColumns}
                columnWrapperStyle={numColumns > 1 ? { justifyContent: 'space-between' } : undefined}
            />
        </Container>
    );
};
