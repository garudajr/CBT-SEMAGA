package id.semaga.cbt.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Path
import id.semaga.cbt.core.designsystem.SemagaBackground
import id.semaga.cbt.core.designsystem.SemagaBlue
import id.semaga.cbt.core.designsystem.SemagaBlueLight
import id.semaga.cbt.core.designsystem.SemagaBlueMist

/**
 * Login-style background: layered blue waves top-right and bottom-left on a light
 * surface. Drawn proportionally, so it scales to any tablet size or orientation.
 */
@Composable
fun WaveBackground(
    modifier: Modifier = Modifier,
    content: @Composable BoxScope.() -> Unit,
) {
    Box(modifier = modifier.fillMaxSize().background(SemagaBackground)) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            // Top-right: pale outer layer
            val topMist = Path().apply {
                moveTo(w * 0.15f, 0f)
                cubicTo(w * 0.55f, h * 0.02f, w * 0.60f, h * 0.16f, w * 0.72f, h * 0.22f)
                cubicTo(w * 0.84f, h * 0.28f, w * 0.95f, h * 0.27f, w, h * 0.29f)
                lineTo(w, 0f)
                close()
            }
            drawPath(topMist, SemagaBlueMist)

            // Top-right: main wave
            val topMain = Path().apply {
                moveTo(w * 0.32f, 0f)
                cubicTo(w * 0.60f, h * 0.03f, w * 0.62f, h * 0.15f, w * 0.76f, h * 0.20f)
                cubicTo(w * 0.86f, h * 0.235f, w * 0.94f, h * 0.225f, w, h * 0.225f)
                lineTo(w, 0f)
                close()
            }
            drawPath(topMain, SemagaBlue)

            // Bottom: light under-layer
            val bottomLight = Path().apply {
                moveTo(0f, h * 0.80f)
                cubicTo(w * 0.30f, h * 0.84f, w * 0.40f, h * 0.92f, w * 0.62f, h * 0.91f)
                cubicTo(w * 0.80f, h * 0.90f, w * 0.92f, h * 0.875f, w, h * 0.87f)
                lineTo(w, h)
                lineTo(0f, h)
                close()
            }
            drawPath(bottomLight, SemagaBlueLight)

            // Bottom-left: main wave
            val bottomMain = Path().apply {
                moveTo(0f, h * 0.71f)
                cubicTo(w * 0.22f, h * 0.72f, w * 0.30f, h * 0.83f, w * 0.42f, h * 0.88f)
                cubicTo(w * 0.60f, h * 0.95f, w * 0.85f, h * 0.93f, w, h * 0.945f)
                lineTo(w, h)
                lineTo(0f, h)
                close()
            }
            drawPath(bottomMain, SemagaBlue)
        }
        content()
    }
}
