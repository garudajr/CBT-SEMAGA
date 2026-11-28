package id.semaga.cbt.data.db.entity

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

/**
 * Exam metadata. In Blind Question Mode this is the ONLY data shown before the exam.
 *
 * Access uses one unified token: the same secret is typed as the exam password or
 * embedded in the QR code. Only its salted hash is stored. Null = no token required.
 */
@Entity(
    tableName = "exams",
    foreignKeys = [
        ForeignKey(
            entity = ExamPackageEntity::class,
            parentColumns = ["id"],
            childColumns = ["package_id"],
            onDelete = ForeignKey.CASCADE,
        )
    ],
    indices = [
        Index(value = ["package_id"]),
        Index(value = ["exam_code"], unique = true),
    ]
)
data class ExamEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    @ColumnInfo(name = "package_id") val packageId: Long,
    @ColumnInfo(name = "exam_code") val examCode: String,
    val title: String,
    val subject: String,
    val description: String?,
    @ColumnInfo(name = "duration_minutes") val durationMinutes: Int,
    @ColumnInfo(name = "available_from") val availableFrom: Long?,
    @ColumnInfo(name = "available_until") val availableUntil: Long?,
    @ColumnInfo(name = "access_token_hash") val accessTokenHash: String?,
    @ColumnInfo(name = "access_token_salt") val accessTokenSalt: String?,
    @ColumnInfo(name = "shuffle_questions") val shuffleQuestions: Boolean,
    @ColumnInfo(name = "shuffle_options") val shuffleOptions: Boolean,
    @ColumnInfo(name = "blind_mode") val blindMode: Boolean,
    @ColumnInfo(name = "max_attempts") val maxAttempts: Int?,
    @ColumnInfo(name = "question_count") val questionCount: Int,
    /** Scoring rules as JSON (defined in Phase 6). */
    @ColumnInfo(name = "scoring_config_json") val scoringConfigJson: String,
)
