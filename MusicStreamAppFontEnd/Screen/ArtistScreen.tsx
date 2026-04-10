import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import type { RootStackParamList } from "../App";

type ArtistScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Artist"
>;
type ArtistScreenRouteProp = RouteProp<RootStackParamList, "Artist">;

type Props = {
  navigation: ArtistScreenNavigationProp;
  route: ArtistScreenRouteProp;
};

export default function ArtistScreen({ navigation, route }: Props) {
  const { artist } = route.params;
  const [isFollowing, setIsFollowing] = useState(false);

  const popularTracks = [
    {
      id: "1",
      title: "Let you free",
      plays: "68M",
      duration: "03:35",
      image: {
        uri: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      },
    },
    {
      id: "2",
      title: "Blinding Lights",
      plays: "93M",
      duration: "04:39",
      image: {
        uri: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      },
    },
    {
      id: "3",
      title: "Levitating",
      plays: "91M",
      duration: "07:48",
      image: {
        uri: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      },
    },
  ];

  const albums = [
    {
      id: "a1",
      title: "ME",
      artist: "Jessica Gonzalez",
      image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
    },
    {
      id: "a2",
      title: "Magna nost",
      artist: "Jessica Gonzalez",
      image: "https://images.unsplash.com/photo-1485579149621-3123dd979885",
    },
    {
      id: "a3",
      title: "Proident irure",
      artist: "Jessica Gonzalez",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
    },
  ];

  const relatedArtists = [
    {
      id: "f1",
      name: "Brian Harris",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    },
    {
      id: "f2",
      name: "Tyler Andrews",
      image: "https://images.unsplash.com/photo-1502764613149-7f1d229e230f",
    },
    {
      id: "f3",
      name: "Magna nost",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header có avatar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Image source={{ uri: artist.image }} style={styles.headerAvatar} />
        <Text style={styles.headerName} numberOfLines={1}>
          {artist.name}
        </Text>
      </View>

      {/* Nội dung scroll */}
      <ScrollView contentContainerStyle={{ paddingBottom: 90 }}>
        {/* Artist Info */}
        <View style={styles.artistInfo}>
          <Image source={{ uri: artist.image }} style={styles.artistImage} />
          <Text style={styles.artistName}>{artist.name}</Text>
          <Text style={styles.followerText}>{artist.followers} Followers</Text>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[
                styles.followButton,
                isFollowing && { backgroundColor: "#333", borderColor: "#666" },
              ]}
              onPress={() => setIsFollowing(!isFollowing)}
            >
              <Text style={styles.followText}>
                {isFollowing ? "Following" : "Follow"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.moreButton}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.shuffleButton}>
              <Ionicons name="shuffle" size={24} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.playButton}>
              <Ionicons name="play" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Popular */}
        <View style={styles.popularSection}>
          <Text style={styles.sectionTitle}>Popular</Text>
          {popularTracks.map((track) => (
            <TouchableOpacity key={track.id} style={styles.trackItem}>
              <Image source={track.image} style={styles.trackImage} />
              <View style={styles.trackInfo}>
                <Text style={styles.trackTitle}>{track.title}</Text>
                <Text style={styles.trackArtist}>{artist.name}</Text>
              </View>
              <View style={styles.trackStats}>
                <Text style={styles.trackPlays}>{track.plays}</Text>
                <Text style={styles.trackDuration}>{track.duration}</Text>
              </View>
              <Ionicons name="ellipsis-horizontal" size={20} color="#666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Albums */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Albums</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {albums.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.albumImage} />
                <Text style={styles.albumTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.albumArtist} numberOfLines={1}>
                  {item.artist}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
            }}
            style={styles.aboutImage}
          />
          <Text numberOfLines={3} style={styles.aboutText}>
            Do in cupidatat aute et in officia aute laboris est Lorem nisi dolor
            consequat voluptate duis irure. Veniam quis amet irure cillum elit
            aliquip sunt cillum cillum do aliqua voluptate ad non magna elit.
          </Text>
          <TouchableOpacity>
            <Text style={styles.viewMore}>View more</Text>
          </TouchableOpacity>
        </View>

        {/* Fans also like */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fans also like</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {relatedArtists.map((fan) => (
              <View key={fan.id} style={styles.card}>
                <Image source={{ uri: fan.image }} style={styles.albumImage} />
                <Text style={styles.albumTitle} numberOfLines={1}>
                  {fan.name}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#1E1E1E",
  },
  headerAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginLeft: 10,
    marginRight: 8,
  },
  headerName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  artistInfo: { alignItems: "center", paddingVertical: 20 },
  artistImage: { width: 140, height: 140, borderRadius: 70, marginBottom: 16 },
  artistName: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  followerText: { color: "#aaa", fontSize: 14, marginBottom: 20 },
  actionRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  followButton: {
    borderWidth: 1,
    borderColor: "#8B5CF6",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  followText: { color: "#8B5CF6", fontWeight: "600" },
  moreButton: { padding: 8 },
  shuffleButton: { backgroundColor: "#333", padding: 10, borderRadius: 20 },
  playButton: { backgroundColor: "#8B5CF6", padding: 14, borderRadius: 28 },
  popularSection: { paddingHorizontal: 20 },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },
  trackItem: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  trackImage: { width: 56, height: 56, borderRadius: 8, marginRight: 12 },
  trackInfo: { flex: 1 },
  trackTitle: { color: "#fff", fontSize: 16, fontWeight: "600" },
  trackArtist: { color: "#999", fontSize: 12 },
  trackStats: { alignItems: "flex-end", marginRight: 12 },
  trackPlays: { color: "#666", fontSize: 12 },
  trackDuration: { color: "#666", fontSize: 12 },
  section: { marginTop: 20, paddingHorizontal: 20 },
  card: { width: 140, marginRight: 14 },
  albumImage: { width: 140, height: 140, borderRadius: 10 },
  albumTitle: { color: "#fff", fontWeight: "600", marginTop: 8 },
  albumArtist: { color: "#aaa", fontSize: 12 },
  aboutImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  aboutText: { color: "#ccc", lineHeight: 20 },
  viewMore: { color: "#8B5CF6", marginTop: 6, fontWeight: "500" },
});
