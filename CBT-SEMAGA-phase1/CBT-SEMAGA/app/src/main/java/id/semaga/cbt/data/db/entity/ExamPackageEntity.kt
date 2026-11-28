package id.semaga.cbt.data.db.entity

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

/** One imported .semaga package. A package may contain one or more exams. */
@Entity(
    tableName = "exam_packages",
    indices = [Index(value = ["package_uuid"], unique = true)]
)
data class ExamPackageEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    @ColumnInfo(name = "package_uuid") val packageUuid: String,
    val title: String,
    val author: String?,
    @ColumnInfo(name = "format_version") val formatVersion: Int,
    @ColumnInfo(name = "package_version") val packageVersion: String?,
    @ColumnInfo(name = "source_file_name") val sourceFileName: String?,
    @ColumnInfo(name = "checksum_sha256") val checksumSha256: String,
    @ColumnInfo(name = "is_encrypted") val isEncrypted: Boolean,
    @ColumnInfo(name = "imported_at") val importedAt: Long,
)
