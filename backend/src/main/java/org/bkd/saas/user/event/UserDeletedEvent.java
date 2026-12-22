package org.bkd.saas.user.event;

import java.util.UUID;

public record UserDeletedEvent(UUID userId) {
}
