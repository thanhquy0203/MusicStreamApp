import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Track } from "../App";

const TABS = ["All", "Tracks", "Albums", "Artists"];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const searchResults: (Track & { followers?: string })[] = [
    {
      id: "1",
      title: "Me",
      artist: "Jessica Gonzalez",
      plays: "2.1M",
      duration: "3:36",
      image: {
        uri: "https://i.scdn.co/image/ab67616d0000b273ab1efedc112b4d68d09f46d8",
      },
    },
    {
      id: "2",
      title: "Me Inc",
      artist: "Anthony Taylor",
      plays: "68M",
      duration: "03:35",
      image: {
        uri: "https://i.scdn.co/image/ab67616d0000b2731fbb730d4020e13b2a0cc8e6",
      },
    },
  ];

  const artists = [
    {
      id: "1",
      name: "Mer Watson",
      followers: "1.234K",
      image: {
        uri: "https://i.scdn.co/image/ab6761610000e5eb20c6e8eb5b1b7e8cb395a0e5",
      },
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={{
          alignItems: "center",
          flexGrow: 1,
        }}
      >
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={styles.tab}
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
            {activeTab === tab && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.resultsContainer}>
        {artists.map((artist) => (
          <TouchableOpacity key={artist.id} style={styles.artistResult}>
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

        {searchResults.map((track) => (
          <TouchableOpacity key={track.id} style={styles.trackResult}>
            <Image source={track.image} style={styles.trackImage} />
            <View style={styles.trackInfo}>
              <Text style={styles.trackTitle}>{track.title}</Text>
              <Text style={styles.trackArtist}>{track.artist}</Text>
            </View>
            <View style={styles.trackStats}>
              <Ionicons name="play" size={12} color="#666" />
              <Text style={styles.trackPlays}>{track.plays}</Text>
              <Text style={styles.trackDuration}>{track.duration}</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="ellipsis-horizontal" size={20} color="#666" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E1E1E",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#fff",
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
    marginBottom: 8,
  },
  tab: {
    marginRight: 24,
    alignItems: "center",
    paddingBottom: 8,
    position: "relative",
  },
  tabText: {
    fontSize: 14,
    color: "#999",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "700",
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  artistResult: {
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
  trackResult: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
  },
  trackImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  trackArtist: {
    fontSize: 12,
    color: "#999",
  },
  trackStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginRight: 12,
  },
  trackPlays: {
    fontSize: 12,
    color: "#666",
  },
  trackDuration: {
    fontSize: 12,
    color: "#666",
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    height: 2,
    width: "100%",
    backgroundColor: "#8B5CF6",
    borderRadius: 1,
  },
});
