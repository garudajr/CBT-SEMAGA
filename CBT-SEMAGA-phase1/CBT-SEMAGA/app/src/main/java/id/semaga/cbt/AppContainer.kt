package id.semaga.cbt

import android.content.Context
import id.semaga.cbt.core.time.Clock
import id.semaga.cbt.core.time.SystemClockSource
import id.semaga.cbt.data.datastore.SettingsStore
import id.semaga.cbt.data.db.SemagaDatabase

/**
 * Manual dependency container (no DI framework). Created once in [SemagaApp].
 * Repositories are added here as each phase introduces them.
 */
class AppContainer(context: Context) {
    private val appContext = context.applicationContext

    val clock: Clock = SystemClockSource
    val database: SemagaDatabase by lazy { SemagaDatabase.build(appContext) }
    val settingsStore: SettingsStore by lazy { SettingsStore(appContext) }
}
