package id.semaga.cbt.data.db

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import id.semaga.cbt.data.db.dao.ExamPackageDao
import id.semaga.cbt.data.db.dao.UserDao
import id.semaga.cbt.data.db.entity.AnswerKeyEntity
import id.semaga.cbt.data.db.entity.ExamEntity
import id.semaga.cbt.data.db.entity.ExamPackageEntity
import id.semaga.cbt.data.db.entity.ExamSessionEntity
import id.semaga.cbt.data.db.entity.QuestionEntity
import id.semaga.cbt.data.db.entity.QuestionMediaEntity
import id.semaga.cbt.data.db.entity.QuestionOptionEntity
import id.semaga.cbt.data.db.entity.QuestionResultEntity
import id.semaga.cbt.data.db.entity.ResultEntity
import id.semaga.cbt.data.db.entity.SessionAnswerEntity
import id.semaga.cbt.data.db.entity.UserEntity
import id.semaga.cbt.data.db.entity.ViolationEntity

/**
 * Full schema is defined from Phase 1 so later phases add DAOs, not tables.
 * Any schema change after this bumps [VERSION] and ships an explicit Migration
 * (no destructive fallback: user answers and history must survive updates).
 */
@Database(
    entities = [
        UserEntity::class,
        ExamPackageEntity::class,
        ExamEntity::class,
        QuestionEntity::class,
        QuestionOptionEntity::class,
        QuestionMediaEntity::class,
        AnswerKeyEntity::class,
        ExamSessionEntity::class,
        SessionAnswerEntity::class,
        ResultEntity::class,
        QuestionResultEntity::class,
        ViolationEntity::class,
    ],
    version = SemagaDatabase.VERSION,
    exportSchema = true,
)
abstract class SemagaDatabase : RoomDatabase() {
    abstract fun userDao(): UserDao
    abstract fun examPackageDao(): ExamPackageDao

    companion object {
        const val VERSION = 1
        private const val NAME = "semaga.db"

        fun build(context: Context): SemagaDatabase =
            Room.databaseBuilder(context.applicationContext, SemagaDatabase::class.java, NAME)
                .build()
    }
}
