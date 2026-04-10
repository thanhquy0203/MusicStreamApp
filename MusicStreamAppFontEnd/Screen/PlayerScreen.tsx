"use client";

import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { Audio, AVPlaybackStatus, AVPlaybackStatusSuccess } from "expo-av";
import * as FileSystem from "expo-file-system/legacy";

import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import type { RootStackParamList } from "../App";

type PlayerScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Player"
>;
type PlayerScreenRouteProp = RouteProp<RootStackParamList, "Player">;

type Props = {
  navigation: PlayerScreenNavigationProp;
  route: PlayerScreenRouteProp;
};

const { width } = Dimensions.get("window");

export default function PlayerScreen({ navigation, route }: Props) {
  const { track } = route.params;
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const soundRef = useRef<Audio.Sound | null>(null);
  const [position, setPosition] = useState(0);

  // 🟢 Khởi tạo & phát nhạc
  useEffect(() => {
    let isMounted = true;

    const loadAndPlay = async () => {
      try {
        if (!track.audioFileUrl) {
          console.warn("Track không có audioFileUrl, bỏ qua.");
          return;
        }

        if (Platform.OS === "web") {
          console.log("🌐 Web mode → phát trực tiếp không cache");
          const { sound } = await Audio.Sound.createAsync(
            { uri: track.audioFileUrl },
            { shouldPlay: true },
            onPlaybackStatusUpdate
          );

          soundRef.current = sound;

          const status = await sound.getStatusAsync();
          if (status.isLoaded && isMounted) {
            setDuration(status.durationMillis || 0);
            setIsPlaying(status.isPlaying);
          }
          return; // ⛔ Không chạy phần cache bên dưới
        }

        const cacheDir = `${(FileSystem as any).cacheDirectory}tracks/`;
        await FileSystem.makeDirectoryAsync(cacheDir, { intermediates: true });

        const fileName = `${track.id || track.title}.mp3`;
        const localUri = cacheDir + fileName;

        // 📦 1️⃣ Kiểm tra file trong cache
        const fileInfo = await FileSystem.getInfoAsync(localUri);
        let uriToPlay = track.audioFileUrl;

        if (fileInfo.exists) {
          console.log("📦 Phát từ cache:", localUri);
          uriToPlay = localUri;
        } else {
          console.log("⬇️ Đang tải về cache...");
          const download = await FileSystem.downloadAsync(
            track.audioFileUrl,
            localUri
          );
          console.log("✅ Đã tải:", download.uri);
          uriToPlay = download.uri;

          // 🧹 2️⃣ Sau khi tải, kiểm tra và dọn cache cũ
          await cleanupOldCacheFiles(cacheDir, 4); // chỉ giữ 4 bài gần nhất
        }

        // 🔊 3️⃣ Tạo và phát nhạc
        const { sound } = await Audio.Sound.createAsync(
          { uri: uriToPlay },
          { shouldPlay: true },
          onPlaybackStatusUpdate
        );

        soundRef.current = sound;

        const status = await sound.getStatusAsync();
        if (status.isLoaded && isMounted) {
          setDuration(status.durationMillis || 0);
          setIsPlaying(status.isPlaying);
        }
      } catch (error) {
        console.error("Lỗi tải hoặc phát nhạc:", error);
      }
    };

    loadAndPlay();

    return () => {
      isMounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, [track.audioFileUrl]);

  // 🧹 Hàm dọn cache cũ
  const cleanupOldCacheFiles = async (cacheDir: string, maxFiles: number) => {
    try {
      const files = await FileSystem.readDirectoryAsync(cacheDir);
      if (files.length <= maxFiles) return;

      // Lấy thông tin từng file
      const fileStats = await Promise.all(
        files.map(async (name) => {
          const info = await FileSystem.getInfoAsync(cacheDir + name);
          const modTime =
            info.exists && "modificationTime" in info && info.modificationTime
              ? info.modificationTime
              : 0;
          return { name, modTime };
        })
      );

      // Sắp xếp theo thời gian cũ nhất → mới nhất
      fileStats.sort((a, b) => a.modTime - b.modTime);

      // Xóa file thừa (giữ lại mới nhất)
      const oldFiles = fileStats.slice(0, fileStats.length - maxFiles);
      for (const file of oldFiles) {
        await FileSystem.deleteAsync(cacheDir + file.name, {
          idempotent: true,
        });
        console.log("🗑️ Xóa file cũ:", file.name);
      }
    } catch (err) {
      console.error("Lỗi khi dọn cache:", err);
    }
  };

  // 🎚️ Cập nhật trạng thái nhạc
  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (!status.isLoaded) {
      if (status.error) console.error(`Playback error: ${status.error}`);
      return;
    }

    const s = status as AVPlaybackStatusSuccess;
    setPosition(s.positionMillis);
    setDuration(s.durationMillis || 0);
    setProgress(s.positionMillis / (s.durationMillis || 1));
    setIsPlaying(s.isPlaying);
  };

  // ▶️ / ⏸️
  const togglePlayPause = async () => {
    if (!soundRef.current) return;
    const status = await soundRef.current.getStatusAsync();
    if (!status.isLoaded) return;

    if (status.isPlaying) {
      await soundRef.current.pauseAsync();
    } else {
      await soundRef.current.playAsync();
    }
  };

  // ↔️ Seek nhạc
  const handleSeek = async (value: number) => {
    if (!soundRef.current || !duration) return;
    const position = value * duration;
    await soundRef.current.setPositionAsync(position);
  };

  // 🕒 Format thời gian
  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  // ⏱️ Realtime update mỗi 500ms (Spotify-like)
  useEffect(() => {
    const interval = setInterval(async () => {
      if (soundRef.current) {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded) {
          setPosition(status.positionMillis);
          setProgress(status.positionMillis / (status.durationMillis || 1));
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-down" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Now Playing</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Album Art */}
      <View style={styles.albumArtContainer}>
        <Image source={track.image} style={styles.albumArt} />
      </View>

      {/* Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.trackTitle}>{track.title}</Text>
        <Text style={styles.artistName}>{track.artist}</Text>
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          value={progress}
          onValueChange={setProgress}
          onSlidingComplete={handleSeek}
          minimumTrackTintColor="#8B5CF6"
          maximumTrackTintColor="#333"
          thumbTintColor="#8B5CF6"
        />
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity>
          <Ionicons name="shuffle" size={24} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="play-skip-back" size={32} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.playButton} onPress={togglePlayPause}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={36}
            color="#fff"
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="play-skip-forward" size={32} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="repeat" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Social */}
      <View style={styles.socialContainer}>
        <TouchableOpacity
          style={styles.socialButton}
          onPress={() => setIsLiked(!isLiked)}
        >
          <Ionicons
            name={isLiked ? "heart" : "heart-outline"}
            size={24}
            color={isLiked ? "#8B5CF6" : "#fff"}
          />
          <Text style={styles.socialText}>12K</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Ionicons name="chatbubble-outline" size={24} color="#fff" />
          <Text style={styles.socialText}>450</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Ionicons name="share-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: { fontSize: 16, fontWeight: "600", color: "#fff" },
  albumArtContainer: { alignItems: "center", marginVertical: 40 },
  albumArt: { width: width - 80, height: width - 80, borderRadius: 12 },
  infoContainer: { paddingHorizontal: 32, marginBottom: 32 },
  trackTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  artistName: { fontSize: 18, color: "#999" },
  progressContainer: { paddingHorizontal: 32, marginBottom: 24 },
  slider: { width: "100%", height: 40 },
  timeContainer: { flexDirection: "row", justifyContent: "space-between" },
  timeText: { fontSize: 12, color: "#666" },
  controlsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 32,
    marginBottom: 40,
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#8B5CF6",
    justifyContent: "center",
    alignItems: "center",
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 40,
    paddingHorizontal: 32,
  },
  socialButton: { alignItems: "center", gap: 4 },
  socialText: { fontSize: 12, color: "#999" },
});
