import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Switch,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen({ navigation }: any) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Dữ liệu mẫu (có thể thay bằng dữ liệu backend sau)
  const user = {
    id: 1,
    name: "Đặng Công Quý",
    email: "thanhquy@gmail.com",
    bio: "Yêu âm nhạc và công nghệ. Hiện đang phát triển ứng dụng Music Stream 🎧",
    followers: "65.1K",
    playlists: 8,
    joined: "2025-10-01",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
  };

  const handleEditProfile = () => {
    navigation.navigate("EditProfile", { user });
  };

  const handleFavoriteSongs = () => {
    navigation.navigate("FavoriteSongs", { userId: user.id });
  };

  const handleDownloads = () => {
    navigation.navigate("Downloads");
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
    Alert.alert(
      "Theme changed",
      isDarkMode ? "Switched to Light Mode ☀️" : "Switched to Dark Mode 🌙"
    );
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("authToken");
    Alert.alert("Logged out", "See you again soon!");
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDarkMode ? "#000" : "#121212" }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ marginRight: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
          <Ionicons name="settings-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* User Info */}
        <View style={styles.userSection}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Text style={styles.bio}>{user.bio}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{user.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{user.playlists}</Text>
              <Text style={styles.statLabel}>Playlists</Text>
            </View>
          </View>

          <Text style={styles.joined}>Joined {user.joined}</Text>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity style={styles.item} onPress={handleEditProfile}>
            <Ionicons name="person-outline" size={22} color="#fff" />
            <Text style={styles.itemText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={handleFavoriteSongs}>
            <Ionicons name="heart-outline" size={22} color="#fff" />
            <Text style={styles.itemText}>Favorite Songs</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={handleDownloads}>
            <Ionicons name="cloud-download-outline" size={22} color="#fff" />
            <Text style={styles.itemText}>Downloads</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <View style={styles.itemBetween}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="moon-outline" size={22} color="#fff" />
              <Text style={[styles.itemText, { marginLeft: 12 }]}>Dark Mode</Text>
            </View>
            {/* <Switch
              value={isDarkMode}
              onValueChange={handleToggleDarkMode}
              thumbColor={isDarkMode ? "#8B5CF6" : "#ccc"}
            /> */}
          </View>

          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate("Notifications")}
          >
            <Ionicons name="notifications-outline" size={22} color="#fff" />
            <Text style={styles.itemText}>Notifications</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color="#8B5CF6" />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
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
    paddingVertical: 12,
    backgroundColor: "#1E1E1E",
  },
  headerLeft: { flexDirection: "row", alignItems: "center" },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },
  userSection: { alignItems: "center", paddingVertical: 30 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
  name: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  email: { color: "#aaa", fontSize: 14 },
  bio: {
    color: "#ccc",
    marginTop: 16,
    paddingHorizontal: 30,
    textAlign: "center",
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    gap: 40,
  },
  statBox: { alignItems: "center" },
  statValue: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  statLabel: { color: "#aaa", fontSize: 12 },
  joined: { color: "#777", fontSize: 12, marginTop: 10 },
  section: { marginTop: 30, paddingHorizontal: 20 },
  sectionTitle: { color: "#aaa", fontSize: 13, marginBottom: 8 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.3,
    borderBottomColor: "#333",
  },
  itemBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 0.3,
    borderBottomColor: "#333",
  },
  itemText: { color: "#fff", marginLeft: 12, fontSize: 16 },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    marginHorizontal: 100,
    borderWidth: 1,
    borderColor: "#8B5CF6",
    borderRadius: 25,
    paddingVertical: 10,
  },
  logoutText: {
    color: "#8B5CF6",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 6,
  },
});

// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   ActivityIndicator,
//   Alert,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import API_URL from "../config/apiConfig";

// export default function ProfileScreen({ navigation }: any) {
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   // Gọi API lấy thông tin người dùng từ backend
//   const fetchUserFromBackend = async () => {
//     try {
//       const token = await AsyncStorage.getItem("authToken");
//       if (!token) {
//         Alert.alert("Lỗi", "Không tìm thấy token. Vui lòng đăng nhập lại.");
//         navigation.navigate("Login");
//         return;
//       }

//       const res = await fetch(`${API_URL}/api/users/me`, {
//         method: "GET",
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       });

//       // Kiểm tra lỗi xác thực
//       if (res.status === 401 || res.status === 403) {
//         await AsyncStorage.removeItem("authToken");
//         Alert.alert("Phiên đăng nhập hết hạn", "Vui lòng đăng nhập lại.");
//         navigation.navigate("Login");
//         return;
//       }

//       const text = await res.text();
//       console.log("Phản hồi từ backend:", text);
//       if (!res.ok) throw new Error("Không thể lấy thông tin người dùng.");

//       const data = JSON.parse(text);
//       setUser(data);
//     } catch (err) {
//       console.error("Lỗi khi tải user:", err);
//       Alert.alert("Lỗi", "Không thể kết nối tới server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUserFromBackend();
//   }, []);

//   // Hiển thị khi đang tải dữ liệu
//   if (loading) {
//     return (
//       <View style={styles.loading}>
//         <ActivityIndicator size="large" color="#8B5CF6" />
//         <Text style={{ color: "#aaa", marginTop: 8 }}>Đang tải thông tin...</Text>
//       </View>
//     );
//   }

//   // Nếu không có dữ liệu user
//   if (!user) {
//     return (
//       <View style={styles.loading}>
//         <Text style={{ color: "#fff" }}>Không có thông tin người dùng</Text>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.headerLeft}>
//           <TouchableOpacity
//             onPress={() => navigation.goBack()}
//             style={{ marginRight: 10 }}
//           >
//             <Ionicons name="arrow-back" size={24} color="#fff" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Profile</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
//           <Ionicons name="settings-outline" size={22} color="#fff" />
//         </TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={{ paddingBottom: 90 }}>
//         {/* User Info */}
//         <View style={styles.userSection}>
//           <Image
//             source={{
//               uri:
//                 user.profile_picture_url ||
//                 "https://via.placeholder.com/150?text=User",
//             }}
//             style={styles.avatar}
//           />
//           <Text style={styles.name}>{user.username}</Text>
//           <Text style={styles.email}>{user.email}</Text>
//           {user.bio && <Text style={styles.bio}>{user.bio}</Text>}

//           <Text style={styles.role}>{user.role}</Text>
//           <Text style={styles.createdAt}>
//             Joined {new Date(user.created_at).toLocaleDateString()}
//           </Text>
//         </View>

//         {/* Account Section */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Account</Text>
//           <TouchableOpacity
//             style={styles.item}
//             onPress={() => navigation.navigate("EditProfile")}
//           >
//             <Ionicons name="person-outline" size={22} color="#fff" />
//             <Text style={styles.itemText}>Edit Profile</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.item}>
//             <Ionicons name="heart-outline" size={22} color="#fff" />
//             <Text style={styles.itemText}>Favorite Songs</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.item}>
//             <Ionicons name="cloud-download-outline" size={22} color="#fff" />
//             <Text style={styles.itemText}>Downloads</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Logout */}
//         <TouchableOpacity
//           style={styles.logoutButton}
//           onPress={async () => {
//             await AsyncStorage.removeItem("authToken");
//             navigation.navigate("Login");
//           }}
//         >
//           <Ionicons name="log-out-outline" size={22} color="#8B5CF6" />
//           <Text style={styles.logoutText}>Log out</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#121212" },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: "#1E1E1E",
//   },
//   headerLeft: { flexDirection: "row", alignItems: "center" },
//   headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },
//   loading: {
//     flex: 1,
//     backgroundColor: "#121212",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   userSection: { alignItems: "center", paddingVertical: 30 },
//   avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
//   name: { color: "#fff", fontSize: 22, fontWeight: "bold" },
//   email: { color: "#aaa", fontSize: 14 },
//   role: { color: "#8B5CF6", fontSize: 14, marginTop: 6 },
//   createdAt: { color: "#777", fontSize: 12, marginTop: 4 },
//   bio: {
//     color: "#ccc",
//     marginTop: 16,
//     paddingHorizontal: 30,
//     textAlign: "center",
//     lineHeight: 20,
//   },
//   section: { marginTop: 30, paddingHorizontal: 20 },
//   sectionTitle: { color: "#aaa", fontSize: 13, marginBottom: 8 },
//   item: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     borderBottomWidth: 0.3,
//     borderBottomColor: "#333",
//   },
//   itemText: { color: "#fff", marginLeft: 12, fontSize: 16 },
//   logoutButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     marginTop: 40,
//     marginHorizontal: 100,
//     borderWidth: 1,
//     borderColor: "#8B5CF6",
//     borderRadius: 25,
//     paddingVertical: 10,
//   },
//   logoutText: {
//     color: "#8B5CF6",
//     fontWeight: "600",
//     fontSize: 16,
//     marginLeft: 6,
//   },
// });
