package id.semaga.cbt.data.datastore

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.emptyPreferences
import androidx.datastore.preferences.core.longPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.flow.map
import java.io.IOException

private val Context.settingsDataStore: DataStore<Preferences> by preferencesDataStore(name = "settings")

class SettingsStore(context: Context) {

    private val store = context.applicationContext.settingsDataStore

    private object Keys {
        val STRICT = booleanPreferencesKey("strict_security_mode")
        val PRACTICE_PAUSE = booleanPreferencesKey("practice_allow_pause")
        val KEEP_SCREEN_ON = booleanPreferencesKey("keep_screen_on")
        /** Logged-in user ID; absent = logged out (used from Phase 2). */
        val SESSION_USER_ID = longPreferencesKey("session_user_id")
    }

    private val safeData: Flow<Preferences> = store.data.catch { e ->
        if (e is IOException) emit(emptyPreferences()) else throw e
    }

    val settings: Flow<AppSettings> = safeData.map { p ->
        val d = AppSettings()
        AppSettings(
            strictSecurityMode = p[Keys.STRICT] ?: d.strictSecurityMode,
            practiceAllowPause = p[Keys.PRACTICE_PAUSE] ?: d.practiceAllowPause,
            keepScreenOn = p[Keys.KEEP_SCREEN_ON] ?: d.keepScreenOn,
        )
    }

    val sessionUserId: Flow<Long?> = safeData.map { it[Keys.SESSION_USER_ID] }

    suspend fun setStrictSecurityMode(enabled: Boolean) = store.edit { it[Keys.STRICT] = enabled }
    suspend fun setPracticeAllowPause(enabled: Boolean) = store.edit { it[Keys.PRACTICE_PAUSE] = enabled }
    suspend fun setKeepScreenOn(enabled: Boolean) = store.edit { it[Keys.KEEP_SCREEN_ON] = enabled }

    suspend fun setSessionUser(userId: Long?) {
        store.edit { prefs ->
            prefs.remove(Keys.SESSION_USER_ID)
            if (userId != null) prefs[Keys.SESSION_USER_ID] = userId
        }
    }
}
