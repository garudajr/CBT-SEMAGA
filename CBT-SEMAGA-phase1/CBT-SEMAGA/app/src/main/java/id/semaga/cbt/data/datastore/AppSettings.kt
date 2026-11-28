package id.semaga.cbt.data.datastore

/** User-adjustable settings. Defaults favour realistic exam conditions. */
data class AppSettings(
    /** Exam refuses to start unless screen pinning / lock task is verified. */
    val strictSecurityMode: Boolean = true,
    /** Practice Mode only: allow pausing the timer. Never applies in strict exams. */
    val practiceAllowPause: Boolean = false,
    /** Keep the screen on during an exam. */
    val keepScreenOn: Boolean = true,
)
