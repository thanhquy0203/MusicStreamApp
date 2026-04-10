// screens/UploadTrackScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Switch,
  Image,
  Platform,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker"; // Dùng để chọn ảnh
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import API_URL from "../config/apiConfig";

type Props = NativeStackScreenProps<RootStackParamList, "UploadTrackScreen">;

const UploadTrackScreen = ({ navigation }: Props) => {
  const [title, setTitle] = useState("");
  const [albumId, setAlbumId] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [audioFile, setAudioFile] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [coverArtImage, setCoverArtImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null);
  const [uploading, setUploading] = useState(false);

  // Hàm chọn ảnh bìa
  const selectCoverArt = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Lỗi", "Cần cấp quyền truy cập thư viện ảnh");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setCoverArtImage(result.assets[0]);
    }
  };

  // Hàm chọn file âm thanh
  const selectAudioFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "audio/*",
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;
      const asset = result.assets[0];
      setAudioFile(asset);
      Alert.alert("Đã chọn", asset.name ?? "File");
    } catch (err) {
      console.error("Lỗi chọn file:", err);
      Alert.alert("Lỗi", "Không thể chọn file");
    }
  };

  // BƯỚC 2: UPLOAD (ĐÃ SỬA LẠI)
  const uploadTrack = async () => {
    if (!title.trim()) return Alert.alert("Lỗi", "Nhập tiêu đề");
    if (!audioFile) return Alert.alert("Lỗi", "Chọn file âm thanh");

    setUploading(true);
    console.log("Bắt đầu upload (Gửi cả 2 file lên server)...");

    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        Alert.alert("Lỗi", "Chưa đăng nhập");
        setUploading(false);
        return;
      }

      // Tạo một FormData duy nhất
      const formData = new FormData();

      if (Platform.OS === "web" && audioFile.file) {
        // CÁCH LÀM CHO WEB
        formData.append("file", audioFile.file as any);
      } else {
        // 1. Thêm file âm thanh (key: "file")
        formData.append("file", {
          uri: audioFile.uri,
          name: audioFile.name ?? "track.mp3",
          type: audioFile.mimeType ?? "audio/mpeg",
        } as any);
      }

      // 2. Thêm file ảnh (key: "coverArt") - (NẾU CÓ)
      if (coverArtImage) {
        if (Platform.OS === "web" && coverArtImage.file) {
          // CÁCH LÀM CHO WEB
          formData.append("coverArt", coverArtImage.file as any);
        } else {
          formData.append("coverArt", {
            uri: coverArtImage.uri,
            name: coverArtImage.fileName ?? "cover.jpg",
            type: coverArtImage.mimeType ?? "image/jpeg",
          } as any);
          console.log("  - Đã đính kèm ảnh bìa");
        }
      }

      // 3. Thêm các trường text
      formData.append("title", title);
      formData.append("isPublic", String(isPublic));
      if (albumId.trim()) formData.append("albumId", albumId);

      console.log("FormData đang được gửi đi...");
      const url = `${API_URL}/api/tracks`;
      console.log("Gửi tới:", url);

      // Gửi request duy nhất
      const response = await axios.post(url, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        timeout: 120_000, // Tăng timeout vì upload 2 file
      });

      console.log("Upload thành công:", response.data);
      Alert.alert("Thành công", `ID: ${response.data.trackId}`);
      navigation.goBack();
    } catch (error: any) {
      console.error("Upload thất bại:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });

      const msg = error.response?.data?.message || error.message || "Lỗi";
      Alert.alert("Lỗi", msg);
    } finally {
      setUploading(false);
      console.log("Kết thúc upload");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Tiêu đề *</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Nhập tiêu đề"
      />

      <Text style={styles.label}>Album ID</Text>
      <TextInput
        style={styles.input}
        value={albumId}
        onChangeText={setAlbumId}
        placeholder="ID album"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Ảnh bìa (Cover Art)</Text>
      <TouchableOpacity style={styles.imageButton} onPress={selectCoverArt}>
        {coverArtImage ? (
          <Image
            source={{ uri: coverArtImage.uri }}
            style={styles.coverArtPreview}
          />
        ) : (
          <Text style={styles.imageButtonText}>Chọn ảnh (tỷ lệ 1:1)</Text>
        )}
      </TouchableOpacity>

      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>Đăng công khai</Text>
        <Switch
          trackColor={{ false: "#ccc", true: "#007AFF" }}
          thumbColor={"#fff"}
          onValueChange={setIsPublic}
          value={isPublic}
        />
      </View>

      <TouchableOpacity style={styles.fileButton} onPress={selectAudioFile}>
        <Text style={styles.fileButtonText}>
          {audioFile?.name ? `Đã chọn: ${audioFile.name}` : "Chọn file (.mp3)"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.uploadButton, uploading && styles.disabled]}
        onPress={uploadTrack}
        disabled={uploading}
      >
        {uploading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.uploadButtonText}>Upload</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

// Styles giữ nguyên như cũ
const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 8, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  imageButton: {
    backgroundColor: "#f0f0f0",
    height: 180,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    overflow: "hidden",
  },
  imageButtonText: {
    fontSize: 16,
    color: "#555",
    fontWeight: "500",
  },
  coverArtPreview: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  fileButton: {
    backgroundColor: "#f0f0f0",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 24,
  },
  fileButtonText: { fontSize: 16, color: "#333", fontWeight: "500" },
  uploadButton: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  disabled: { backgroundColor: "#aaa" },
  uploadButtonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});

export default UploadTrackScreen;
