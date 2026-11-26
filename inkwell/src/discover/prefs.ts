import Storage from 'expo-sqlite/kv-store';
export const getGenres = (): string[] => JSON.parse(Storage.getItemSync('fav_genres') ?? '[]');
export const setGenres = (g: string[]) => Storage.setItemSync('fav_genres', JSON.stringify(g));
