import React from 'react';
import styled from 'styled-components/native';
import { Album } from '../types';
import { theme } from '../config/theme';

interface Props {
    album: Album;
    onPress: () => void;
}

const CardContainer = styled.TouchableOpacity`
  background-color: ${theme.colors.surface};
  border-radius: ${theme.spacing.s}px;
  overflow: hidden;
  margin-bottom: ${theme.spacing.m}px;
  elevation: 3;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 3.84px;
  flex-direction: row;
  align-items: center;
`;

const Thumbnail = styled.Image`
  width: 100px;
  height: 100px;
`;

const InfoContainer = styled.View`
  padding: ${theme.spacing.m}px;
  flex: 1;
`;

const Title = styled.Text`
  color: ${theme.colors.text};
  font-size: ${theme.typography.title.fontSize}px;
  font-weight: ${theme.typography.title.fontWeight};
  margin-bottom: ${theme.spacing.s}px;
`;

const Artist = styled.Text`
  color: ${theme.colors.textSecondary};
  font-size: ${theme.typography.body.fontSize}px;
`;

export const AlbumCard: React.FC<Props> = ({ album, onPress }) => {
    return (
        <CardContainer onPress={onPress}>
            <Thumbnail source={{ uri: album.artworkUrl100 }} />
            <InfoContainer>
                <Title numberOfLines={2}>{album.collectionName}</Title>
                <Artist>{album.artistName}</Artist>
            </InfoContainer>
        </CardContainer>
    );
};
