import { Album } from './index';

export type RootStackParamList = {
    Dashboard: undefined;
    AlbumDetails: { album: Album };
};
