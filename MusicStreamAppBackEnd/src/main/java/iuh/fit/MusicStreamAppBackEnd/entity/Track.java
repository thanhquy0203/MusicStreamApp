package iuh.fit.MusicStreamAppBackEnd.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.EqualsAndHashCode;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@EqualsAndHashCode(of = "trackId")
@Entity
@Table(name = "tracks")
public class Track {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "track_id")
    private Long trackId;

    private String title;
    private int duration;
    @Column(name = "play_count")
    private int playCount;
    @Column(name = "audio_file_url")
    private String audioFileUrl;
    @Column(name = "cover_art_url")
    private String coverArtUrl;
    @Column(name = "release_date")
    private LocalDate releaseDate;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TrackStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "creator_user_id")
    private User creator;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "album_id")
    private Album album;

    @PrePersist
    protected void onCreate() {
        if (this.status == null) {
            this.status = TrackStatus.AVAILABLE; // Mặc định là hiển thị
        }
    }

    public enum TrackStatus {
        AVAILABLE, // Đang hiển thị
        REMOVED    // Đã bị Admin gỡ
    }
}