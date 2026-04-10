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
  Modal,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Post, Comment } from "../types/index";

export default function FeedScreen() {
  const [showComments, setShowComments] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // ✅ Dữ liệu có ảnh từ Unsplash + RandomUser
  const posts: Post[] = [
    {
      id: "1",
      user: {
        name: "Jessica Gonzalez",
        avatar: { uri: "https://randomuser.me/api/portraits/women/44.jpg" },
      },
      track: {
        id: "1",
        title: "FLOWER",
        artist: "Jessica Gonzalez",
        plays: "2.1M",
        duration: "3:36",
        image: {
          uri: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=900&q=60",
        },
      },
      timeAgo: "3d",
      likes: 20,
      comments: 3,
      shares: 1,
    },
    {
      id: "2",
      user: {
        name: "William King",
        avatar: { uri: "https://randomuser.me/api/portraits/men/22.jpg" },
      },
      track: {
        id: "2",
        title: "Me",
        artist: "William King",
        plays: "1.8M",
        duration: "05:15",
        image: {
          uri: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=60",
        },
      },
      timeAgo: "5d",
      likes: 45,
      comments: 9,
      shares: 2,
    },
  ];

  const comments: Comment[] = [
    {
      id: "1",
      user: "Sally Rooney",
      text: "Do duis cul",
      timeAgo: "17h",
      likes: 1,
    },
    {
      id: "2",
      user: "Jason",
      text: "Minim magna exc",
      timeAgo: "48m",
      likes: 1,
    },
  ];

  const handleCommentPress = (post: Post) => {
    setSelectedPost(post);
    setShowComments(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feed</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {posts.map((post) => (
          <View key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <Image source={post.user.avatar} style={styles.userAvatar} />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{post.user.name}</Text>
                <Text style={styles.postTime}>
                  Posted a track {post.timeAgo}
                </Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-horizontal" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            <Image source={post.track.image} style={styles.trackImage} />

            <View style={styles.trackInfo}>
              <Text style={styles.trackTitle}>{post.track.title}</Text>
              <Text style={styles.trackArtist}>{post.track.artist}</Text>
              <View style={styles.trackStats}>
                <Ionicons name="play" size={12} color="#666" />
                <Text style={styles.trackPlays}>{post.track.plays}</Text>
                <Text style={styles.trackDuration}>{post.track.duration}</Text>
              </View>
            </View>

            <View style={styles.postActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="heart-outline" size={24} color="#fff" />
                <Text style={styles.actionText}>{post.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleCommentPress(post)}
              >
                <Ionicons name="chatbubble-outline" size={24} color="#fff" />
                <Text style={styles.actionText}>{post.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="share-outline" size={24} color="#fff" />
                <Text style={styles.actionText}>{post.shares}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal
        visible={showComments}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowComments(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedPost?.comments} comments
              </Text>
              <TouchableOpacity onPress={() => setShowComments(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.commentsList}>
              {comments.map((comment) => (
                <View key={comment.id} style={styles.commentItem}>
                  <View style={styles.commentHeader}>
                    <Text style={styles.commentUser}>{comment.user}</Text>
                    <Text style={styles.commentTime}>{comment.timeAgo}</Text>
                  </View>
                  <Text style={styles.commentText}>{comment.text}</Text>
                  <View style={styles.commentActions}>
                    <TouchableOpacity style={styles.commentAction}>
                      <Text style={styles.commentActionText}>
                        {comment.likes} like
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.commentAction}>
                      <Text style={styles.commentActionText}>Reply</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>

            <View style={styles.commentInputContainer}>
              <TextInput
                style={styles.commentInput}
                placeholder="Write a comment..."
                placeholderTextColor="#666"
              />
              <TouchableOpacity>
                <Ionicons name="send" size={24} color="#8B5CF6" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E1E",
  },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  postCard: {
    marginBottom: 24,
    borderBottomWidth: 8,
    borderBottomColor: "#1E1E1E",
    paddingBottom: 16,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  userAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontWeight: "600", color: "#fff", marginBottom: 2 },
  postTime: { fontSize: 12, color: "#999" },
  trackImage: { width: "100%", height: 300, marginVertical: 12 },
  trackInfo: { paddingHorizontal: 20, marginBottom: 12 },
  trackTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  trackArtist: { fontSize: 14, color: "#999", marginBottom: 8 },
  trackStats: { flexDirection: "row", alignItems: "center", gap: 8 },
  trackPlays: { fontSize: 12, color: "#666" },
  trackDuration: { fontSize: 12, color: "#666" },
  postActions: { flexDirection: "row", paddingHorizontal: 20, gap: 32 },
  actionButton: { flexDirection: "row", alignItems: "center", gap: 8 },
  actionText: { fontSize: 14, color: "#999" },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#1E1E1E",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  commentsList: { padding: 20 },
  commentItem: { marginBottom: 20 },
  commentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  commentUser: { fontSize: 14, fontWeight: "600", color: "#fff" },
  commentTime: { fontSize: 12, color: "#666" },
  commentText: { fontSize: 14, color: "#ccc", marginBottom: 8 },
  commentActions: { flexDirection: "row", gap: 16 },
  commentAction: { paddingVertical: 4 },
  commentActionText: { fontSize: 12, color: "#8B5CF6" },
  commentInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#333",
    gap: 12,
  },
  commentInput: {
    flex: 1,
    backgroundColor: "#121212",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: "#fff",
  },
});
