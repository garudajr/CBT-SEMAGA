package id.semaga.cbt.data.datastore

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class AppSettingsTest {

    @Test
    fun `defaults favour realistic exam conditions`() {
        val s = AppSettings()
        assertTrue("Strict Security Mode must default to ON", s.strictSecurityMode)
        assertFalse("Practice pause must default to OFF", s.practiceAllowPause)
        assertTrue(s.keepScreenOn)
    }
}
