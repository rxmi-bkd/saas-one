package org.bkd.saas.user.rest;

import static org.bkd.saas.shared.dto.RateLimitPolicyEnum.PASSWORD_CONFIRMATION_FAILURES_BY_USER;
import static org.bkd.saas.shared.rest.SharedAssertions.assertKo;
import static org.bkd.saas.user.exception.PasswordMismatchException.ERROR_MSG;
import static org.bkd.saas.user.rest.Routes.MOBILE_UPDATE_USER_PASSWORD_ENDPOINT;
import static org.bkd.saas.user.rest.UserAssertions.assertCreateUserOk;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import org.bkd.saas.AbstractIntegrationTest;
import org.bkd.saas.security.rest.request.LoginRequest;
import org.bkd.saas.shared.dto.ErrorDto;
import org.bkd.saas.shared.service.RateLimitService;
import org.bkd.saas.user.dto.UserDto;
import org.bkd.saas.user.rest.request.CreateUserRequest;
import org.bkd.saas.user.rest.request.UpdateUserPasswordRequest;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.bean.override.mockito.MockitoSpyBean;

class UpdateUserPasswordMobileIntegrationTests extends AbstractIntegrationTest {
  private static final String EMAIL = "update-password-mobile@example.com";
  private static final String OLD_PASSWORD = "password123";
  private static final String NEW_PASSWORD = "new-password456";
  private static final String WRONG_PASSWORD = "wrong-password";

  @MockitoSpyBean
  private RateLimitService rateLimitService;

  private UserDto user;
  private String accessToken;

  @BeforeEach
  void beforeEach() {
    CreateUserRequest createUserRequest = new CreateUserRequest(EMAIL, OLD_PASSWORD);
    ResponseEntity<UserDto> createUserResponse = userClient.createUserOk(createUserRequest);
    user = assertCreateUserOk(createUserResponse, EMAIL);
    LoginRequest loginRequest = new LoginRequest(EMAIL, OLD_PASSWORD);
    accessToken = securityClient.loginMobileAndGetAccessToken(loginRequest);
  }

  @AfterEach
  void afterEach() {
    userRepository.deleteAll();
  }

  @Test
  void shouldReturn400_whenOldPasswordIsWrong() {
    UpdateUserPasswordRequest request = new UpdateUserPasswordRequest(WRONG_PASSWORD, NEW_PASSWORD);
    ResponseEntity<ErrorDto> response = userClient.updateUserPasswordMobileKo(accessToken, request);
    assertKo(response, HttpStatus.BAD_REQUEST, MOBILE_UPDATE_USER_PASSWORD_ENDPOINT, ERROR_MSG);
  }

  @Test
  void shouldCheckLimitAndCountAttempt_whenOldPasswordIsWrong() {
    UpdateUserPasswordRequest request = new UpdateUserPasswordRequest(WRONG_PASSWORD, NEW_PASSWORD);
    userClient.updateUserPasswordMobileKo(accessToken, request);
    String key = user.id().toString();
    verify(rateLimitService).checkAvailableOrThrow(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
    verify(rateLimitService).consume(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
  }

  @Test
  void shouldCheckLimitWithoutCountingAttempt_whenOldPasswordIsCorrect() {
    UpdateUserPasswordRequest request = new UpdateUserPasswordRequest(OLD_PASSWORD, NEW_PASSWORD);
    userClient.updateUserPasswordMobileOk(accessToken, request);
    String key = user.id().toString();
    verify(rateLimitService).checkAvailableOrThrow(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
    verify(rateLimitService, never()).consume(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
  }
}
