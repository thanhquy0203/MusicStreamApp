package iuh.fit.MusicStreamAppBackEnd.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.io.IOException;
import java.util.Map;

@Service
public class FileStorageService {

    @Autowired
    private Cloudinary cloudinary;

    /**
     * Phương thức này để upload Audio file
     */
    public String uploadAudioFile(byte[] fileBytes, String originalFilename) throws IOException {

        // 1. Tách tên file gốc (bỏ phần đuôi .mp3, .wav, ...)
        // Ví dụ: "bài hát của tôi.mp3" -> "bài hát của tôi"
        String publicId = originalFilename;
        if (originalFilename != null && originalFilename.contains(".")) {
            publicId = originalFilename.substring(0, originalFilename.lastIndexOf('.'));
        }

        // 2. Thêm các tham số tùy chọn cho Cloudinary
        Map params = ObjectUtils.asMap(
                "resource_type", "video", // Bắt buộc cho file âm thanh
                "folder", "music_uploads", // <-- TÊN THƯ MỤC CỦA BẠN
                "public_id", publicId, // <-- TÊN FILE GỐC (ĐÃ BỎ ĐUÔI)
                "unique_filename", false, // <-- KHÔNG THÊM HẬU TỐ NGẪU NHIÊN
                "overwrite", true // Tự động ghi đè nếu file trùng tên
        );

        // 3. Tải file lên
        Map uploadResult = cloudinary.uploader().upload(fileBytes, params);
        return (String) uploadResult.get("secure_url");
    }

    /**
     * Phương thức này để upload ảnh của track
     */
    public String uploadImageFile(byte[] fileBytes, String originalFilename) throws IOException {
        String publicId = originalFilename;
        if (originalFilename != null && originalFilename.contains(".")) {
            publicId = originalFilename.substring(0, originalFilename.lastIndexOf('.'));
        }

        Map params = ObjectUtils.asMap(
                "resource_type", "image",
                "folder", "track_images",
                "public_id", publicId,
                "unique_filename", false,
                "overwrite", true
        );

        Map uploadResult = cloudinary.uploader().upload(fileBytes, params);
        return (String) uploadResult.get("secure_url");
    }
}