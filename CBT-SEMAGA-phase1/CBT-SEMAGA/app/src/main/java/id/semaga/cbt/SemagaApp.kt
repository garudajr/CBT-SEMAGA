package id.semaga.cbt

import android.app.Application
import android.content.Context

class SemagaApp : Application() {
    lateinit var container: AppContainer
        private set

    override fun onCreate() {
        super.onCreate()
        container = AppContainer(this)
    }
}

/** Convenience accessor for the app-wide container. */
val Context.appContainer: AppContainer
    get() = (applicationContext as SemagaApp).container
