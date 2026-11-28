package id.semaga.cbt.core.time

import android.os.SystemClock

/**
 * Time source abstraction. The exam timer (Phase 4) uses both clocks:
 * - [nowWallMs]: wall clock, survives reboots, used for the persisted deadline.
 * - [elapsedRealtimeMs]: monotonic since boot, unaffected by user clock changes,
 *   used to detect clock tampering during a session.
 * Tests inject a fake implementation.
 */
interface Clock {
    fun nowWallMs(): Long
    fun elapsedRealtimeMs(): Long
}

object SystemClockSource : Clock {
    override fun nowWallMs(): Long = System.currentTimeMillis()
    override fun elapsedRealtimeMs(): Long = SystemClock.elapsedRealtime()
}
