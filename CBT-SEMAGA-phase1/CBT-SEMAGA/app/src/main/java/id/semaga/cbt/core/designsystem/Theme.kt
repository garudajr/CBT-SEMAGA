package id.semaga.cbt.core.designsystem

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

private val SemagaColors = lightColorScheme(
    primary = SemagaBlue,
    onPrimary = Color.White,
    primaryContainer = SemagaLavenderSoft,
    onPrimaryContainer = SemagaInk,
    secondary = SemagaLavender,
    onSecondary = SemagaInk,
    secondaryContainer = SemagaLavenderMist,
    onSecondaryContainer = SemagaInk,
    background = SemagaBackground,
    onBackground = SemagaInk,
    surface = SemagaSurface,
    onSurface = SemagaInk,
    surfaceVariant = SemagaLavenderMist,
    onSurfaceVariant = SemagaInkMuted,
    outline = SemagaOutline,
    error = SemagaWrong,
)

private val SemagaShapes = Shapes(
    extraSmall = RoundedCornerShape(4.dp),
    small = RoundedCornerShape(6.dp),
    medium = RoundedCornerShape(12.dp),
    large = RoundedCornerShape(20.dp),
    extraLarge = RoundedCornerShape(28.dp),
)

/** Always light: an exam platform keeps one predictable, formal appearance. */
@Composable
fun SemagaTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = SemagaColors,
        typography = SemagaTypography,
        shapes = SemagaShapes,
        content = content,
    )
}
