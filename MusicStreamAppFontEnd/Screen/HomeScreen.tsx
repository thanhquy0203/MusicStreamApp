// Screen/HomeScreen.tsx
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  SafeAreaView,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList, Track } from "../App";
import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API_URL from "../config/apiConfig";
import { useFocusEffect } from "@react-navigation/native";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "MainTabs"
>;

type Props = {
  navigation: HomeScreenNavigationProp;
};
type User = {
  userId: number;
  username: string;
  profilePictureUrl: string | null;
  verified: boolean;
};
type BackendTrack = {
  trackId: number;
  title: string;
  duration: number;
  audioFileUrl: string;
  playCount: number;
  releaseDate: string;
  creator: { userId: number; username: string };
  coverArtUrl: string | null;
  album: any;
};

export default function HomeScreen({ navigation }: Props) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [popularArtists, setPopularArtists] = useState<User[]>([]);
  const [loadingArtists, setLoadingArtists] = useState(true);

  const [allTracks, setAllTracks] = useState<BackendTrack[]>([]);

  const [loadingAll, setLoadingAll] = useState(true);
  const charts = [
    {
      id: "1",
      title: "Top 50",
      country: "Canada",
      description: "Daily chart-toppers update",
      image: {
        uri: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
      },
    },
    {
      id: "2",
      title: "Top 50",
      country: "Global",
      description: "Daily chart-toppers update",
      image: {
        uri: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
      },
    },
  ];

  useFocusEffect(
    useCallback(() => {
      const loadUser = async () => {
        try {
          const userJson = await AsyncStorage.getItem("user");
          if (userJson) {
            const parsed = JSON.parse(userJson);
            setUser(parsed);
          }
        } catch (error) {
          console.error("Lỗi lấy user:", error);
        }
      };

      const fetchAllTracks = async () => {
        try {
          const response = await fetch(`${API_URL}/api/tracks/songs`);
          if (!response.ok) {
            throw new Error("Lỗi khi lấy danh sách bài hát");
          }
          const data = await response.json();
          setAllTracks(data);
        } catch (error) {
          console.error("Lỗi fetch tracks:", error);
        } finally {
          setLoadingAll(false);
        }
      };
      const fetchPopularArtists = async () => {
        try {
          const response = await fetch(`${API_URL}/api/users/popular`);
          if (!response.ok)
            throw new Error("Lỗi khi lấy danh sách nghệ sĩ phổ biến");
          const data = await response.json();
          setPopularArtists(data);
        } catch (error) {
          console.error("Lỗi fetch popular artists:", error);
        } finally {
          setLoadingArtists(false);
        }
      };

      loadUser();
      fetchAllTracks();
      fetchPopularArtists();
    }, [])
  );

  const handleLogout = async () => {
    await AsyncStorage.multiRemove(["token", "user"]);
    navigation.replace("Welcome");
  };
  const handleFollow = async (artistId: number) => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        Alert.alert("Error", "Bạn cần đăng nhập để follow.");
        return;
      }

      const response = await fetch(`${API_URL}/api/users/${artistId}/follow`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        Alert.alert("Đã follow!", "Bạn đã theo dõi nghệ sĩ này.");
      } else {
        const text = await response.text();
        console.error("Follow error:", text);
        Alert.alert("Lỗi", "Không thể follow người dùng này.");
      }
    } catch (error) {
      console.error("Lỗi follow:", error);
      Alert.alert("Lỗi mạng", "Vui lòng thử lại sau.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={styles.userName}>{user?.username || "User"}</Text>
              {user?.verified && (
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color="#1DB954"
                  style={{ marginLeft: 4 }}
                />
              )}
            </View>
          </View>
          <TouchableOpacity onPress={() => setShowDropdown(!showDropdown)}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200",
              }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>

        {/* DROPDOWN MENU */}
        <Modal
          transparent={true}
          visible={showDropdown}
          animationType="fade"
          onRequestClose={() => setShowDropdown(false)}
        >
          <Pressable
            style={styles.modalBackground}
            onPress={() => setShowDropdown(false)}
          >
            <View style={styles.dropdownMenu}>
              <TouchableOpacity
                onPress={() => {
                  setShowDropdown(false);
                  navigation.navigate("ProfileScreen");
                }}
                style={styles.dropdownItem}
              >
                <Ionicons name="person-outline" size={16} color="#fff" />
                <Text style={styles.dropdownText}>Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowDropdown(false);
                  // navigation.navigate("SettingsScreen");
                }}
                style={styles.dropdownItem}
              >
                <Ionicons name="settings-outline" size={16} color="#fff" />
                <Text style={styles.dropdownText}>Settings</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowDropdown(false);
                  navigation.navigate("UploadTrackScreen");
                }}
                style={styles.dropdownItem}
              >
                <Ionicons name="cloud-upload-outline" size={16} color="#fff" />
                <Text style={styles.dropdownText}>Upload Track</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowDropdown(false);
                  navigation.navigate("PremiumSubscription");
                }}
                style={styles.dropdownItem}
              >
                <Ionicons name="star-outline" size={16} color="#fff" />
                <Text style={styles.dropdownText}>Premium</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleLogout}
                style={styles.dropdownItem}
              >
                <Ionicons name="log-out-outline" size={16} color="#fff" />
                <Text style={styles.dropdownText}>Logout</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setShowDropdown(false);
                  navigation.navigate("Artist", {
                    artist: {
                      id: "1",
                      name: "Ryan Young",
                      followers: "65.1K",
                      image:
                        "https://images.unsplash.com/photo-1517841905240-472988babdf9",
                    },
                  });
                }}
                style={styles.dropdownItem}
              >
                <Ionicons name="person-outline" size={16} color="#fff" />
                <Text style={styles.dropdownText}>ArtistScreen</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Modal>

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="What you want to listen to"
            placeholderTextColor="#666"
          />
        </View>

        {/* SUGGESTIONS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggestions for you</Text>
          {loadingAll ? (
            <Text style={{ color: "#aaa", paddingHorizontal: 20 }}>
              Loading...
            </Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {allTracks.map((track) => (
                <TouchableOpacity
                  key={track.trackId.toString()}
                  style={styles.suggestionCard}
                  onPress={() =>
                    navigation.navigate("Player", {
                      track: {
                        id: track.trackId.toString(),
                        title: track.title,
                        artist: track.creator?.username || "Unknown",
                        plays: track.playCount?.toString() || "0",
                        duration: `${Math.floor(track.duration / 60)}:${String(
                          track.duration % 60
                        ).padStart(2, "0")}`,
                        image: {
                          uri: track.album?.coverUrl || track.coverArtUrl,
                        },
                        audioFileUrl: track.audioFileUrl,
                      },
                    })
                  }
                >
                  <Image
                    source={{
                      uri: track.album?.coverUrl || track.coverArtUrl,
                    }}
                    style={styles.suggestionImage}
                  />
                  <Text style={styles.suggestionTitle}>{track.title}</Text>
                  <Text style={styles.suggestionArtist}>
                    {track.creator?.username || "Unknown"}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* CHARTS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Charts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {charts.map((chart) => (
              <TouchableOpacity key={chart.id} style={styles.chartCard}>
                <Image source={chart.image} style={styles.chartImage} />
                <View style={styles.chartInfo}>
                  <Text style={styles.chartTitle}>{chart.title}</Text>
                  <Text style={styles.chartCountry}>{chart.country}</Text>
                  <Text style={styles.chartDescription}>
                    {chart.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* POPULAR ARTISTS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular artists</Text>
          </View>

          {loadingArtists ? (
            <Text style={{ color: "#aaa", paddingHorizontal: 20 }}>
              Loading...
            </Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {popularArtists.map((artist) => (
                <View key={artist.userId.toString()} style={styles.artistCard}>
                  <Image
                    source={{
                      uri:
                        artist.profilePictureUrl ||
                        "https://via.placeholder.com/150?text=User",
                    }}
                    style={styles.artistImage}
                  />
                  <Text style={styles.artistName}>{artist.username}</Text>
                  {artist.verified && (
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color="#1DB954"
                      style={{ marginBottom: 8 }}
                    />
                  )}
                  <TouchableOpacity
                    style={styles.followButton}
                    onPress={() => handleFollow(artist.userId)}
                  >
                    <Text style={styles.followButtonText}>Follow</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          )}
        </View>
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
    paddingTop: 20,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 14,
    color: "#999",
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E1E1E",
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: "#fff",
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: "#8B5CF6",
  },
  suggestionCard: {
    width: 160,
    marginLeft: 20,
  },
  suggestionImage: {
    width: 160,
    height: 160,
    borderRadius: 12,
    marginBottom: 8,
  },
  suggestionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  suggestionArtist: {
    fontSize: 12,
    color: "#999",
  },
  chartCard: {
    width: 200,
    marginLeft: 20,
  },
  chartImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 8,
  },
  chartInfo: {
    gap: 4,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  chartCountry: {
    fontSize: 14,
    color: "#999",
  },
  chartDescription: {
    fontSize: 12,
    color: "#666",
  },
  artistCard: {
    alignItems: "center",
    marginLeft: 20,
    width: 120,
  },
  artistImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
  },
  artistName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
    textAlign: "center",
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
  modalBackground: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  dropdownMenu: {
    marginTop: 80,
    marginRight: 20,
    backgroundColor: "#1E1E1E",
    borderRadius: 12,
    padding: 8,
    width: 180,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  dropdownText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
});
