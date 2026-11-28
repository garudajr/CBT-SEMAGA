package id.semaga.cbt.domain.model

/**
 * Core enums shared by the database, engine and package format.
 * They are stored in Room as their [code]/[name] strings so persisted data stays
 * readable and stable even if enum order changes.
 */
enum class QuestionType(val code: String) {
    MULTIPLE_CHOICE("MC"),
    MULTIPLE_RESPONSE("MR"),
    TRUE_FALSE("TF"),
    ORDERING("ORDER"),
    SHORT_ANSWER("SHORT");

    companion object {
        /** Case- and whitespace-insensitive lookup; returns null for unknown codes. */
        fun fromCode(code: String?): QuestionType? {
            val c = code?.trim() ?: return null
            return entries.firstOrNull { it.code.equals(c, ignoreCase = true) }
        }
    }
}

enum class Difficulty { EASY, MEDIUM, HARD }

/** EXAM = timed, secured, blind. QUIZ = practice with instant feedback, no lock. */
enum class SessionMode { EXAM, QUIZ }

enum class SessionStatus { ACTIVE, SUBMITTED, AUTO_SUBMITTED, ABANDONED }

/** How the exam screen was locked when the session started. */
enum class LockMode { NONE, SCREEN_PINNING, LOCK_TASK }

enum class QuestionOutcome { CORRECT, PARTIAL, WRONG, UNANSWERED }

enum class MediaRole { STEM, OPTION }

enum class ViolationType {
    FOCUS_LOST,
    APP_BACKGROUNDED,
    PIN_EXITED,
    SCREEN_OFF,
    MULTI_WINDOW,
    CLOCK_JUMP,
}
