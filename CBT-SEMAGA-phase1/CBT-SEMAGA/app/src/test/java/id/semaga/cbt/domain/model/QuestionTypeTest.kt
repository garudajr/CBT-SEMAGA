package id.semaga.cbt.domain.model

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class QuestionTypeTest {

    @Test
    fun `all five question types are defined with unique codes`() {
        assertEquals(5, QuestionType.entries.size)
        assertEquals(5, QuestionType.entries.map { it.code }.toSet().size)
    }

    @Test
    fun `fromCode resolves package codes case-insensitively`() {
        assertEquals(QuestionType.MULTIPLE_CHOICE, QuestionType.fromCode("MC"))
        assertEquals(QuestionType.MULTIPLE_RESPONSE, QuestionType.fromCode("mr"))
        assertEquals(QuestionType.TRUE_FALSE, QuestionType.fromCode(" tf "))
        assertEquals(QuestionType.ORDERING, QuestionType.fromCode("Order"))
        assertEquals(QuestionType.SHORT_ANSWER, QuestionType.fromCode("SHORT"))
    }

    @Test
    fun `fromCode returns null for unknown or missing codes`() {
        assertNull(QuestionType.fromCode("ESSAY"))
        assertNull(QuestionType.fromCode(""))
        assertNull(QuestionType.fromCode(null))
    }
}
