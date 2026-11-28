package id.semaga.cbt.data.db.entity

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

/**
 * A question. [stemPayload] and [explanationPayload] may be encrypted at rest
 * (Keystore AES-GCM, Phase 7) when the exam uses Blind Question Mode.
 */
@Entity(
    tableName = "questions",
    foreignKeys = [
        ForeignKey(
            entity = ExamEntity::class,
            parentColumns = ["id"],
            childColumns = ["exam_id"],
            onDelete = ForeignKey.CASCADE,
        )
    ],
    indices = [
        Index(value = ["exam_id"]),
        Index(value = ["exam_id", "source_id"], unique = true),
    ]
)
data class QuestionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    @ColumnInfo(name = "exam_id") val examId: Long,
    /** Question ID as written in the package JSON. */
    @ColumnInfo(name = "source_id") val sourceId: String,
    @ColumnInfo(name = "order_index") val orderIndex: Int,
    /** [id.semaga.cbt.domain.model.QuestionType.code] */
    val type: String,
    @ColumnInfo(name = "stem_payload") val stemPayload: String,
    @ColumnInfo(name = "payload_encrypted") val payloadEncrypted: Boolean,
    /** [id.semaga.cbt.domain.model.Difficulty.name] */
    val difficulty: String,
    val weight: Double,
    @ColumnInfo(name = "explanation_payload") val explanationPayload: String?,
)

@Entity(
    tableName = "question_options",
    foreignKeys = [
        ForeignKey(
            entity = QuestionEntity::class,
            parentColumns = ["id"],
            childColumns = ["question_id"],
            onDelete = ForeignKey.CASCADE,
        )
    ],
    indices = [Index(value = ["question_id"])]
)
data class QuestionOptionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    @ColumnInfo(name = "question_id") val questionId: Long,
    /** "A", "B", ... or the item key for ordering questions. */
    @ColumnInfo(name = "option_key") val optionKey: String,
    val text: String,
    @ColumnInfo(name = "order_index") val orderIndex: Int,
)

/** Image file stored in app-private storage; [relativePath] is relative to filesDir. */
@Entity(
    tableName = "question_media",
    foreignKeys = [
        ForeignKey(
            entity = QuestionEntity::class,
            parentColumns = ["id"],
            childColumns = ["question_id"],
            onDelete = ForeignKey.CASCADE,
        ),
        ForeignKey(
            entity = QuestionOptionEntity::class,
            parentColumns = ["id"],
            childColumns = ["option_id"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index(value = ["question_id"]), Index(value = ["option_id"])]
)
data class QuestionMediaEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    @ColumnInfo(name = "question_id") val questionId: Long,
    @ColumnInfo(name = "option_id") val optionId: Long?,
    @ColumnInfo(name = "relative_path") val relativePath: String,
    @ColumnInfo(name = "mime_type") val mimeType: String,
    val width: Int,
    val height: Int,
    /** [id.semaga.cbt.domain.model.MediaRole.name] */
    val role: String,
)

/**
 * Answer key kept in its own table so blind-mode screens never load it.
 * [keyPayload] is JSON (correct option keys / order / accepted answers), encrypted at rest.
 */
@Entity(
    tableName = "answer_keys",
    foreignKeys = [
        ForeignKey(
            entity = QuestionEntity::class,
            parentColumns = ["id"],
            childColumns = ["question_id"],
            onDelete = ForeignKey.CASCADE,
        )
    ]
)
data class AnswerKeyEntity(
    @PrimaryKey @ColumnInfo(name = "question_id") val questionId: Long,
    @ColumnInfo(name = "key_payload") val keyPayload: String,
    @ColumnInfo(name = "payload_encrypted") val payloadEncrypted: Boolean,
)
