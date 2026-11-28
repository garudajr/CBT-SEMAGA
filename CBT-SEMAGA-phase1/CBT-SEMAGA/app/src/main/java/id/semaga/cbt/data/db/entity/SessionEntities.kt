package id.semaga.cbt.data.db.entity

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

/**
 * One exam/quiz attempt.
 *
 * Timer model (Phase 4): [deadlineWall] is fixed at start, so time keeps running while
 * the app is closed or the device restarts. [lastSavedWall], [lastSavedElapsed] and
 * [bootCountAtSave] allow clock-tamper detection. [pausedRemainingMs] is used only
 * by Practice Mode when pausing is enabled.
 */
@Entity(
    tableName = "exam_sessions",
    foreignKeys = [
        ForeignKey(
            entity = ExamEntity::class,
            parentColumns = ["id"],
            childColumns = ["exam_id"],
            onDelete = ForeignKey.CASCADE,
        ),
        ForeignKey(
            entity = UserEntity::class,
            parentColumns = ["id"],
            childColumns = ["user_id"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index(value = ["exam_id"]), Index(value = ["user_id"]), Index(value = ["status"])]
)
data class ExamSessionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    @ColumnInfo(name = "exam_id") val examId: Long,
    @ColumnInfo(name = "user_id") val userId: Long,
    /** [id.semaga.cbt.domain.model.SessionMode.name] */
    val mode: String,
    /** [id.semaga.cbt.domain.model.SessionStatus.name] */
    val status: String,
    @ColumnInfo(name = "strict_mode") val strictMode: Boolean,
    @ColumnInfo(name = "started_at_wall") val startedAtWall: Long,
    @ColumnInfo(name = "deadline_wall") val deadlineWall: Long,
    @ColumnInfo(name = "paused_remaining_ms") val pausedRemainingMs: Long?,
    @ColumnInfo(name = "last_saved_wall") val lastSavedWall: Long,
    @ColumnInfo(name = "last_saved_elapsed") val lastSavedElapsed: Long,
    @ColumnInfo(name = "boot_count_at_save") val bootCountAtSave: Int?,
    /** JSON array of question IDs in display order (after shuffle). */
    @ColumnInfo(name = "question_order_json") val questionOrderJson: String,
    /** JSON map questionId -> option ID order (after shuffle). */
    @ColumnInfo(name = "option_order_json") val optionOrderJson: String,
    @ColumnInfo(name = "current_index") val currentIndex: Int,
    /** [id.semaga.cbt.domain.model.LockMode.name] */
    @ColumnInfo(name = "lock_mode") val lockMode: String,
    @ColumnInfo(name = "submitted_at") val submittedAt: Long?,
)

/** One answer per question per session; written immediately on every change (autosave). */
@Entity(
    tableName = "session_answers",
    primaryKeys = ["session_id", "question_id"],
    foreignKeys = [
        ForeignKey(
            entity = ExamSessionEntity::class,
            parentColumns = ["id"],
            childColumns = ["session_id"],
            onDelete = ForeignKey.CASCADE,
        ),
        ForeignKey(
            entity = QuestionEntity::class,
            parentColumns = ["id"],
            childColumns = ["question_id"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index(value = ["question_id"])]
)
data class SessionAnswerEntity(
    @ColumnInfo(name = "session_id") val sessionId: Long,
    @ColumnInfo(name = "question_id") val questionId: Long,
    /** Type-specific answer JSON; null = unanswered. */
    @ColumnInfo(name = "answer_json") val answerJson: String?,
    @ColumnInfo(name = "is_flagged") val isFlagged: Boolean,
    @ColumnInfo(name = "updated_at") val updatedAt: Long,
)

@Entity(
    tableName = "results",
    foreignKeys = [
        ForeignKey(
            entity = ExamSessionEntity::class,
            parentColumns = ["id"],
            childColumns = ["session_id"],
            onDelete = ForeignKey.CASCADE,
        )
    ]
)
data class ResultEntity(
    @PrimaryKey @ColumnInfo(name = "session_id") val sessionId: Long,
    @ColumnInfo(name = "raw_score") val rawScore: Double,
    @ColumnInfo(name = "max_score") val maxScore: Double,
    /** Score scaled to 0..100. */
    @ColumnInfo(name = "final_score") val finalScore: Double,
    @ColumnInfo(name = "correct_count") val correctCount: Int,
    @ColumnInfo(name = "partial_count") val partialCount: Int,
    @ColumnInfo(name = "incorrect_count") val incorrectCount: Int,
    @ColumnInfo(name = "unanswered_count") val unansweredCount: Int,
    /** Scoring rules used, frozen at submission so history stays reproducible. */
    @ColumnInfo(name = "scoring_snapshot_json") val scoringSnapshotJson: String,
    @ColumnInfo(name = "computed_at") val computedAt: Long,
)

@Entity(
    tableName = "question_results",
    primaryKeys = ["session_id", "question_id"],
    foreignKeys = [
        ForeignKey(
            entity = ExamSessionEntity::class,
            parentColumns = ["id"],
            childColumns = ["session_id"],
            onDelete = ForeignKey.CASCADE,
        ),
        ForeignKey(
            entity = QuestionEntity::class,
            parentColumns = ["id"],
            childColumns = ["question_id"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index(value = ["question_id"])]
)
data class QuestionResultEntity(
    @ColumnInfo(name = "session_id") val sessionId: Long,
    @ColumnInfo(name = "question_id") val questionId: Long,
    /** [id.semaga.cbt.domain.model.QuestionOutcome.name] */
    val outcome: String,
    @ColumnInfo(name = "points_awarded") val pointsAwarded: Double,
    @ColumnInfo(name = "points_possible") val pointsPossible: Double,
)

@Entity(
    tableName = "violations",
    foreignKeys = [
        ForeignKey(
            entity = ExamSessionEntity::class,
            parentColumns = ["id"],
            childColumns = ["session_id"],
            onDelete = ForeignKey.CASCADE,
        )
    ],
    indices = [Index(value = ["session_id"])]
)
data class ViolationEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    @ColumnInfo(name = "session_id") val sessionId: Long,
    /** [id.semaga.cbt.domain.model.ViolationType.name] */
    val type: String,
    @ColumnInfo(name = "occurred_at") val occurredAt: Long,
    @ColumnInfo(name = "duration_ms") val durationMs: Long?,
    val detail: String?,
)
