import React from 'react';
import { ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';
import { theme } from '../config/theme';

type AlbumDetailsRouteProp = RouteProp<RootStackParamList, 'AlbumDetails'>;

const Container = styled.ScrollView`
  flex: 1;
  background-color: ${theme.colors.background};
`;

const HeaderImage = styled.Image`
  width: 100%;
  height: 300px;
  resize-mode: cover;
`;

const Content = styled.View`
  padding: ${theme.spacing.l}px;
`;

const Title = styled.Text`
  color: ${theme.colors.text};
  font-size: ${theme.typography.header.fontSize}px;
  font-weight: ${theme.typography.header.fontWeight};
  margin-bottom: ${theme.spacing.s}px;
`;

const Subtitle = styled.Text`
  color: ${theme.colors.secondary};
  font-size: ${theme.typography.title.fontSize}px;
  margin-bottom: ${theme.spacing.m}px;
`;

const DetailRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.s}px;
  border-bottom-width: 1px;
  border-bottom-color: ${theme.colors.border};
  padding-bottom: ${theme.spacing.s}px;
`;

const Label = styled.Text`
  color: ${theme.colors.textSecondary};
  font-size: ${theme.typography.body.fontSize}px;
`;

const Value = styled.Text`
  color: ${theme.colors.text};
  font-size: ${theme.typography.body.fontSize}px;
  font-weight: 600;
  max-width: 70%;
  text-align: right;
`;

export const AlbumDetailsScreen = () => {
    const route = useRoute<AlbumDetailsRouteProp>();
    const { album } = route.params;

    return (
        <Container>
            <HeaderImage source={{ uri: album.artworkUrl100.replace('100x100bb', '600x600bb') }} />
            <Content>
                <Title>{album.collectionName}</Title>
                <Subtitle>{album.artistName}</Subtitle>

                <DetailRow>
                    <Label>Genre</Label>
                    <Value>{album.primaryGenreName}</Value>
                </DetailRow>
                <DetailRow>
                    <Label>Price</Label>
                    <Value>{album.collectionPrice} {album.currency}</Value>
                </DetailRow>
                <DetailRow>
                    <Label>Release Date</Label>
                    <Value>{new Date(album.releaseDate).toLocaleDateString()}</Value>
                </DetailRow>
                <DetailRow>
                    <Label>Track Count</Label>
                    <Value>{album.trackCount}</Value>
                </DetailRow>
                <DetailRow>
                    <Label>Copyright</Label>
                    <Value>{album.copyright}</Value>
                </DetailRow>
            </Content>
        </Container>
    );
};
