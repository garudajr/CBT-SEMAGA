package id.semaga.cbt

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import id.semaga.cbt.core.designsystem.SemagaTheme
import id.semaga.cbt.feature.foundation.FoundationScreen

/**
 * Single activity for all non-exam screens. Navigation (Phase 2) replaces the
 * Phase 1 foundation screen. The exam itself will run in a separate ExamActivity
 * (Phase 5) so security restrictions never leak into the rest of the app.
 */
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            SemagaTheme {
                FoundationScreen()
            }
        }
    }
}
