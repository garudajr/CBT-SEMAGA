package id.semaga.cbt.core.designsystem.components

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import id.semaga.cbt.core.designsystem.SemagaInk
import id.semaga.cbt.core.designsystem.SemagaLavender

/** Dashboard tile: lavender rounded square with icon, uppercase label underneath. */
@Composable
fun MenuTile(
    label: String,
    icon: Painter,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    tileHeight: Dp = 120.dp,
) {
    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        Surface(
            onClick = onClick,
            shape = RoundedCornerShape(20.dp),
            color = SemagaLavender,
            shadowElevation = 2.dp,
            modifier = Modifier.fillMaxWidth().height(tileHeight),
        ) {
            Box(contentAlignment = Alignment.Center) {
                Image(painter = icon, contentDescription = null, modifier = Modifier.size(52.dp))
            }
        }
        Text(
            text = label.uppercase(),
            style = MaterialTheme.typography.labelMedium,
            color = SemagaInk,
            textAlign = TextAlign.Center,
        )
    }
}
