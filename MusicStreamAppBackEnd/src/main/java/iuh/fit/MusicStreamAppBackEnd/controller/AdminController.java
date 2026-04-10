package iuh.fit.MusicStreamAppBackEnd.controller;

import iuh.fit.MusicStreamAppBackEnd.dto.UserDTO;
import iuh.fit.MusicStreamAppBackEnd.service.PostService;
import iuh.fit.MusicStreamAppBackEnd.service.SubscriptionService;
import iuh.fit.MusicStreamAppBackEnd.service.TrackService;
import iuh.fit.MusicStreamAppBackEnd.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
// Chỉ những ai có vai trò "ROLE_ADMIN" mới có thể gọi bất kỳ API nào trong Controller này
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private TrackService trackService;

    @Autowired
    private PostService postService;

    @Autowired
    private SubscriptionService subscriptionService;

    /**
     * Lấy danh sách tất cả người dùng (hỗ trợ phân trang).
     * API: GET /api/admin/users?page=0&size=20
     */
    @GetMapping("/users")
    public ResponseEntity<Page<UserDTO>> getAllUsers(@PageableDefault(size = 20) Pageable pageable) {
        Page<UserDTO> users = userService.getAllUsers(pageable);
        return ResponseEntity.ok(users);
    }

    /**
     * Vô hiệu hóa một người dùng.
     * API: PUT /api/admin/users/{id}/deactivate
     */
    @PutMapping("/users/{id}/deactivate")
    public ResponseEntity<Void> deactivateUser(@PathVariable Long id) {
        userService.deactivateUser(id);
        return ResponseEntity.ok().build();
    }

    /**
     * Kích hoạt lại một người dùng.
     * API: PUT /api/admin/users/{id}/activate
     */
    @PutMapping("/users/{id}/activate")
    public ResponseEntity<Void> activateUser(@PathVariable Long id) {
        userService.activateUser(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/tracks/{id}/takedown")
    public ResponseEntity<Void> takedownTrack(@PathVariable Long id) {
        trackService.takedownTrack(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/tracks/{id}/reinstate")
    public ResponseEntity<Void> reinstateTrack(@PathVariable Long id) {
        trackService.reinstateTrack(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/subscriptions/{id}/cancel")
    public ResponseEntity<Void> cancelSubscription(@PathVariable Long id) {
        subscriptionService.cancelSubscriptionByAdmin(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/posts/{id}/hide")
    public ResponseEntity<Void> hidePost(@PathVariable Long id) {
        postService.hidePost(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/posts/{id}/unhide")
    public ResponseEntity<Void> unhidePost(@PathVariable Long id) {
        postService.unhidePost(id);
        return ResponseEntity.ok().build();
    }
}