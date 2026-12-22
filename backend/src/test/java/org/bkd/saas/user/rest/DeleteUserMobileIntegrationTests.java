package org.bkd.saas.user.rest;

import static org.bkd.saas.shared.dto.RateLimitPolicyEnum.PASSWORD_CONFIRMATION_FAILURES_BY_USER;
import static org.bkd.saas.shared.rest.SharedAssertions.assertKo;
import static org.bkd.saas.user.exception.PasswordMismatchException.ERROR_MSG;
import static org.bkd.saas.user.rest.Routes.MOBILE_ME_ENDPOINT;
import static org.bkd.saas.user.rest.UserAssertions.assertCreateUserOk;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import org.bkd.saas.AbstractIntegrationTest;
import org.bkd.saas.security.rest.request.LoginRequest;
import org.bkd.saas.shared.dto.ErrorDto;
import org.bkd.saas.shared.service.RateLimitService;
import org.bkd.saas.user.dto.UserDto;
import org.bkd.saas.user.exception.UserNotFoundException;
import org.bkd.saas.user.rest.request.CreateUserRequest;
import org.bkd.saas.user.rest.request.DeleteUserRequest;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.bean.override.mockito.MockitoSpyBean;

class DeleteUserMobileIntegrationTests extends AbstractIntegrationTest {
  private static final String EMAIL = "delete-user@example.com";
  private static final String PASSWORD = "password123";
  private static final String WRONG_PASSWORD = "wrong-password";
  private static final String SHORT_WRONG_PASSWORD = "short";

  @MockitoSpyBean
  private RateLimitService rateLimitService;

  private UserDto user;
  private String accessToken;

  @BeforeEach
  void beforeEach() {
    user = createUser();
    LoginRequest request = new LoginRequest(EMAIL, PASSWORD);
    accessToken = securityClient.loginMobileAndGetAccessToken(request);
  }

  @AfterEach
  void afterEach() {
    userRepository.deleteAll();
  }

  private UserDto createUser() {
    CreateUserRequest request = new CreateUserRequest(DeleteUserMobileIntegrationTests.EMAIL, PASSWORD);
    ResponseEntity<UserDto> response = userClient.createUserOk(request);
    return assertCreateUserOk(response, DeleteUserMobileIntegrationTests.EMAIL);
  }

  @Test
  void shouldReturn404_whenUserIsAlreadyDeleted() {
    DeleteUserRequest request = new DeleteUserRequest(PASSWORD);
    userClient.deleteUserMobileOk(accessToken, request);
    ResponseEntity<ErrorDto> response = userClient.deleteUserMobileKo(accessToken, request);
    assertKo(response, HttpStatus.NOT_FOUND, MOBILE_ME_ENDPOINT, UserNotFoundException.ERROR_MSG + user.id());
  }

  @Test
  void shouldReturn400_whenPasswordIsWrong() {
    DeleteUserRequest request = new DeleteUserRequest(WRONG_PASSWORD);
    ResponseEntity<ErrorDto> response = userClient.deleteUserMobileKo(accessToken, request);
    assertKo(response, HttpStatus.BAD_REQUEST, MOBILE_ME_ENDPOINT, ERROR_MSG);
  }

  @Test
  void shouldCheckLimitAndCountAttempt_whenPasswordIsWrong() {
    DeleteUserRequest request = new DeleteUserRequest(WRONG_PASSWORD);
    userClient.deleteUserMobileKo(accessToken, request);
    String key = user.id().toString();
    verify(rateLimitService).checkAvailableOrThrow(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
    verify(rateLimitService).consume(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
  }

  @Test
  void shouldCheckLimitWithoutCountingAttempt_whenPasswordIsCorrect() {
    DeleteUserRequest request = new DeleteUserRequest(PASSWORD);
    userClient.deleteUserMobileOk(accessToken, request);
    String key = user.id().toString();
    verify(rateLimitService).checkAvailableOrThrow(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
    verify(rateLimitService, never()).consume(PASSWORD_CONFIRMATION_FAILURES_BY_USER, key);
  }
}
