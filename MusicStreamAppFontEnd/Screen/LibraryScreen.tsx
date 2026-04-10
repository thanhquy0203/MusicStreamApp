"use client";

import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Track, Artist } from "../types/index";

type Album = {
  id: string;
  title: string;
  artist: string;
  songs: number;
  image: { uri: string };
};

const TABS = ["Playlists", "Songs", "Albums", "Artists"];

export default function LibraryScreen() {
  const [activeTab, setActiveTab] = useState("Playlists");

  const playlists = [
    {
      id: "1",
      title: "My Awesome Mix",
      songs: 50,
      image: {
        uri: "https://cdn.getmidnight.com/b5a0b552ae89a91aa34705031852bd16/2022/08/1_1---2022-08-24T165236.013-1.png",
      },
    },
    {
      id: "2",
      title: "Workout Jams",
      songs: 25,
      image: {
        uri: "https://cdn.getmidnight.com/b5a0b552ae89a91aa34705031852bd16/2022/08/1_1---2022-08-24T165236.013-1.png",
      },
    },
  ];

  const albums: Album[] = [
    {
      id: "1",
      title: "Love You For All Time",
      artist: "Ashley Scott",
      songs: 12,
      image: {
        uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAH4t-4xFu9OI2YPI2dI90Brmm3qRaerWL7w&s",
      },
    },
    {
      id: "2",
      title: "It's My Day",
      artist: "Jose Garcia",
      songs: 4,
      image: {
        uri: "https://source.boomplaymusic.com/group10/M00/9F/5C/217d63792b8b4b5a821dfbf816a3d79b_320_320.jpg",
      },
    },
  ];

  const songs: Track[] = [
    {
      id: "1",
      title: "Flowers",
      artist: "Miley Cyrus",
      plays: "2.1M",
      duration: "3:22",
      image: {
        uri: "https://i.ytimg.com/vi/G7KNmW9a75Y/maxresdefault.jpg",
      },
    },
    {
      id: "2",
      title: "Shape of You",
      artist: "Ed Sheeran",
      plays: "68M",
      duration: "03:52",
      image: {
        uri: "https://ss-images.saostar.vn/wp700/2025/7/7/pc/1751874611086/235v3o5elq1-6i6r9mlkzt2-nvxu3audjz3.jpg",
      },
    },
  ];

  const artists: Artist[] = [
    {
      id: "1",
      name: "Ed Sheeran",
      followers: "1.234K",
      image: {
        uri: "https://m.media-amazon.com/images/M/MV5BODI4NTkxOTkxMV5BMl5BanBnXkFtZTgwMzE0MDEzMTE@._V1_FMjpg_UX1000_.jpg",
      },
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Library</Text>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={{
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        {activeTab === "Playlists" && (
          <>
            <TouchableOpacity style={styles.newPlaylistButton}>
              <View style={styles.newPlaylistIcon}>
                <Ionicons name="add" size={32} color="#8B5CF6" />
              </View>
              <Text style={styles.newPlaylistText}>New tag</Text>
            </TouchableOpacity>

            {playlists.map((playlist) => (
              <TouchableOpacity key={playlist.id} style={styles.playlistItem}>
                <Image source={playlist.image} style={styles.playlistImage} />
                <View style={styles.playlistInfo}>
                  <Text style={styles.playlistTitle}>{playlist.title}</Text>
                  <Text style={styles.playlistMeta}>
                    {playlist.songs} songs
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#666" />
              </TouchableOpacity>
            ))}
          </>
        )}

        {activeTab === "Songs" && (
          <>
            {songs.map((song) => (
              <TouchableOpacity key={song.id} style={styles.songItem}>
                <Image source={song.image} style={styles.songImage} />
                <View style={styles.songInfo}>
                  <Text style={styles.songTitle}>{song.title}</Text>
                  <Text style={styles.songArtist}>{song.artist}</Text>
                </View>
                <View style={styles.songStats}>
                  <Ionicons name="play" size={12} color="#666" />
                  <Text style={styles.songPlays}>{song.plays}</Text>
                  <Text style={styles.songDuration}>{song.duration}</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="ellipsis-horizontal" size={20} color="#666" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </>
        )}

        {activeTab === "Albums" && (
          <>
            {albums.map((album) => (
              <TouchableOpacity key={album.id} style={styles.playlistItem}>
                <Image source={album.image} style={styles.playlistImage} />
                <View style={styles.playlistInfo}>
                  <Text style={styles.playlistTitle}>{album.title}</Text>
                  <Text style={styles.playlistMeta}>
                    {album.artist} • {album.songs} songs
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#666" />
              </TouchableOpacity>
            ))}
          </>
        )}

        {activeTab === "Artists" && (
          <>
            {artists.map((artist) => (
              <TouchableOpacity key={artist.id} style={styles.artistItem}>
                <Image source={artist.image} style={styles.artistImage} />
                <View style={styles.artistInfo}>
                  <Text style={styles.artistName}>{artist.name}</Text>
                  <Text style={styles.artistFollowers}>
                    {artist.followers} Followers
                  </Text>
                </View>
                <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.followButtonText}>Follow</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  tabsContainer: {
    maxHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
    marginBottom: 8,
  },
  tab: {
    marginRight: 12,
    backgroundColor: "#2A2A2A",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#FFFFFF",
  },
  tabText: {
    fontSize: 14,
    color: "#B3B3B3",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#121212",
    fontWeight: "700",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  newPlaylistButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
  },
  newPlaylistIcon: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: "#1E1E1E",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  newPlaylistText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  playlistItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
  },
  playlistImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  playlistInfo: {
    flex: 1,
  },
  playlistTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  playlistMeta: {
    fontSize: 12,
    color: "#999",
  },
  songItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
  },
  songImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 12,
    color: "#999",
  },
  songStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginRight: 12,
  },
  songPlays: {
    fontSize: 12,
    color: "#666",
  },
  songDuration: {
    fontSize: 12,
    color: "#666",
  },
  artistItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
  },
  artistImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
  artistInfo: {
    flex: 1,
  },
  artistName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  artistFollowers: {
    fontSize: 12,
    color: "#999",
  },
  followButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#8B5CF6",
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
  },
  followButtonText: {
    color: "#8B5CF6",
    fontSize: 12,
    fontWeight: "600",
  },
});
