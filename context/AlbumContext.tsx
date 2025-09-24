// AlbumContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Album {
  id: number;
  name: string;
  totalImages: number;
}

interface AlbumContextType {
  albums: Album[];
  addAlbum: (album: Omit<Album, "id">) => void;
}

const AlbumContext = createContext<AlbumContextType | undefined>(undefined);

export const AlbumProvider = ({ children }: { children: ReactNode }) => {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [nextId, setNextId] = useState(1);

  const addAlbum = (album: Omit<Album, "id">) => {
    setAlbums((prev) => [...prev, { ...album, id: nextId }]);
    setNextId((id) => id + 1);
  };

  return (
    <AlbumContext.Provider value={{ albums, addAlbum }}>
      {children}
    </AlbumContext.Provider>
  );
};

export const useAlbums = () => {
  const context = useContext(AlbumContext);
  if (!context) throw new Error("useAlbums must be used within AlbumProvider");
  return context;
};
