package id.semaga.cbt.data.db.dao

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import id.semaga.cbt.data.db.entity.ExamPackageEntity
import kotlinx.coroutines.flow.Flow

/** Minimal for Phase 1; the transactional importer is added in Phase 7. */
@Dao
interface ExamPackageDao {
    @Query("SELECT * FROM exam_packages ORDER BY imported_at DESC")
    fun observeAll(): Flow<List<ExamPackageEntity>>

    @Query("SELECT * FROM exam_packages WHERE package_uuid = :uuid LIMIT 1")
    suspend fun findByUuid(uuid: String): ExamPackageEntity?

    @Insert(onConflict = OnConflictStrategy.ABORT)
    suspend fun insert(pkg: ExamPackageEntity): Long

    @Delete
    suspend fun delete(pkg: ExamPackageEntity)
}
