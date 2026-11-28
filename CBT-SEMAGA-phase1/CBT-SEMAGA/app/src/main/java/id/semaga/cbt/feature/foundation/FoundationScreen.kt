package id.semaga.cbt.feature.foundation

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBarsPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import id.semaga.cbt.R
import id.semaga.cbt.appContainer
import id.semaga.cbt.core.designsystem.SemagaBlue
import id.semaga.cbt.core.designsystem.SemagaInkMuted
import id.semaga.cbt.core.designsystem.SemagaTheme
import id.semaga.cbt.core.designsystem.components.MenuTile
import id.semaga.cbt.core.designsystem.components.PillTextField
import id.semaga.cbt.core.designsystem.components.SemagaPrimaryButton
import id.semaga.cbt.core.designsystem.components.WaveBackground
import id.semaga.cbt.data.datastore.AppSettings
import id.semaga.cbt.data.db.SemagaDatabase
import kotlinx.coroutines.CancellationException

/** Database health shown on the Phase 1 screen. */
sealed interface DbStatus {
    data object Checking : DbStatus
    data class Ready(val userCount: Int) : DbStatus
    data class Error(val message: String) : DbStatus
}

/**
 * Phase 1 verification screen: proves the theme, design-system components, Room and
 * DataStore all initialise on a real device. Replaced by Splash/Login in Phase 2.
 */
@Composable
fun FoundationScreen() {
    val container = LocalContext.current.appContainer
    val dbStatus by produceState<DbStatus>(initialValue = DbStatus.Checking) {
        value = try {
            DbStatus.Ready(container.database.userDao().count())
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            DbStatus.Error(e.message ?: e.javaClass.simpleName)
        }
    }
    val settings by container.settingsStore.settings.collectAsState(initial = AppSettings())
    FoundationContent(dbStatus = dbStatus, settings = settings)
}

@Composable
fun FoundationContent(dbStatus: DbStatus, settings: AppSettings) {
    var sampleText by remember { mutableStateOf("") }

    WaveBackground {
        Image(
            painter = painterResource(R.drawable.ic_semaga_emblem),
            contentDescription = stringResource(R.string.cd_emblem),
            modifier = Modifier
                .align(Alignment.TopEnd)
                .systemBarsPadding()
                .padding(top = 24.dp, end = 32.dp)
                .size(120.dp),
        )

        Box(
            modifier = Modifier
                .fillMaxSize()
                .systemBarsPadding()
                .verticalScroll(rememberScrollState()),
            contentAlignment = Alignment.Center,
        ) {
            Column(
                modifier = Modifier
                    .widthIn(max = 720.dp)
                    .fillMaxWidth()
                    .padding(horizontal = 40.dp, vertical = 180.dp),
                verticalArrangement = Arrangement.spacedBy(20.dp),
            ) {
                Text(
                    text = stringResource(R.string.foundation_title),
                    style = MaterialTheme.typography.headlineMedium,
                    color = SemagaBlue,
                )
                Text(
                    text = stringResource(R.string.foundation_subtitle),
                    style = MaterialTheme.typography.titleMedium,
                    color = SemagaInkMuted,
                )

                Card(
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    Column(
                        modifier = Modifier.padding(20.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp),
                    ) {
                        Text(
                            text = stringResource(R.string.foundation_phase),
                            style = MaterialTheme.typography.titleLarge,
                        )
                        val dbText = when (dbStatus) {
                            DbStatus.Checking -> stringResource(R.string.foundation_db_checking)
                            is DbStatus.Ready -> stringResource(
                                R.string.foundation_db_ready,
                                SemagaDatabase.VERSION,
                                dbStatus.userCount,
                            )
                            is DbStatus.Error -> stringResource(R.string.foundation_db_error, dbStatus.message)
                        }
                        Text(text = dbText, style = MaterialTheme.typography.bodyMedium)
                        Text(
                            text = stringResource(
                                R.string.foundation_settings,
                                stringResource(if (settings.strictSecurityMode) R.string.on else R.string.off),
                            ),
                            style = MaterialTheme.typography.bodyMedium,
                        )
                    }
                }

                // Design-system sample components (for visual review only).
                PillTextField(
                    value = sampleText,
                    onValueChange = { sampleText = it },
                    placeholder = "Password",
                    isPassword = true,
                )
                Row(modifier = Modifier.fillMaxWidth()) {
                    Spacer(modifier = Modifier.weight(1f))
                    SemagaPrimaryButton(text = "Cek", onClick = {}, modifier = Modifier.weight(1f))
                }
                Spacer(modifier = Modifier.height(8.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(24.dp)) {
                    val icon = painterResource(R.drawable.ic_semaga_emblem)
                    MenuTile(label = "Mulai Ujian", icon = icon, onClick = {}, modifier = Modifier.weight(1f))
                    MenuTile(label = "Kuis", icon = icon, onClick = {}, modifier = Modifier.weight(1f))
                    MenuTile(label = "Jadwal", icon = icon, onClick = {}, modifier = Modifier.weight(1f))
                }
            }
        }
    }
}

@Preview(name = "Tablet portrait", widthDp = 800, heightDp = 1280, showBackground = true)
@Composable
private fun FoundationPreview() {
    SemagaTheme {
        FoundationContent(dbStatus = DbStatus.Ready(0), settings = AppSettings())
    }
}
