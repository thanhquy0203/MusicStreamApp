// context/PlayerContext.tsx
import { createContext, useContext, useState, useEffect } from "react";
import { Audio } from "expo-av";

type Track = {
  id: string;
  title: string;
  artist: string;
  plays: string;
  duration: string;
  image: { uri: string };
  audioFileUrl: string;
};

type PlayerContextType = {
  currentTrack: Track | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  playTrack: (track: Track) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
};

const PlayerContext = createContext<PlayerContextType>({
  currentTrack: null,
  isPlaying: false,
  position: 0,
  duration: 0,
  playTrack: async () => {},
  togglePlayPause: async () => {},
  seekTo: async () => {},
});

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  const playTrack = async (track: Track) => {
    try {
      // DỪNG BÀI CŨ
      if (sound) {
        await sound.unloadAsync();
      }

      // CẬP NHẬT NGAY LẬP TỨC
      setCurrentTrack(track);
      setIsPlaying(true);
      setPosition(0);
      setDuration(0); // Reset

      // TẢI NHẠC
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: track.audioFileUrl },
        { shouldPlay: true }
      );

      setSound(newSound);

      // LẤY DURATION NGAY KHI CÓ
      const status = await newSound.getStatusAsync();
      if (status.isLoaded) {
        setDuration(status.durationMillis || 0);
      }

      // CẬP NHẬT PROGRESS + PLAY STATE
      newSound.setOnPlaybackStatusUpdate((status: any) => {
        if (status.isLoaded) {
          setPosition(status.positionMillis);
          setDuration(status.durationMillis || duration);
          setIsPlaying(status.isPlaying);

          if (status.didJustFinish) {
            setIsPlaying(false);
            setCurrentTrack(null);
            setSound(null);
          }
        }
      });
    } catch (error) {
      console.error("Lỗi phát nhạc:", error);
    }
  };

  const togglePlayPause = async () => {
    if (!sound) return;
    const status = await sound.getStatusAsync();
    if (status.isLoaded) {
      if (status.isPlaying) {
        await sound.pauseAsync();
      } else {
        await sound.playAsync();
      }
      setIsPlaying(!status.isPlaying);
    }
  };

  const seekTo = async (pos: number) => {
    if (sound) {
      await sound.setPositionAsync(pos);
      setPosition(pos);
    }
  };

  useEffect(() => {
    return () => {
      if (sound) sound.unloadAsync();
    };
  }, [sound]);

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        position,
        duration,
        playTrack,
        togglePlayPause,
        seekTo,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => useContext(PlayerContext);
