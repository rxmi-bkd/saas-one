package org.bkd.saas.shared.rest;

import jakarta.servlet.http.HttpServletRequest;
import org.bkd.saas.shared.dto.ErrorDto;
import org.bkd.saas.shared.exception.TooManyRequestsException;
import org.bkd.saas.shared.factory.ErrorDtoFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class SharedControllerAdvice {

  @ExceptionHandler(TooManyRequestsException.class)
  public ResponseEntity<ErrorDto> handleTooManyRequests(TooManyRequestsException e, HttpServletRequest request) {
    ErrorDto error = ErrorDtoFactory.buildError(HttpStatus.TOO_MANY_REQUESTS, e.getMessage(), request.getRequestURI());
    String retryAfter = String.valueOf(e.getRetryAfterSeconds());
    return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).header(HttpHeaders.RETRY_AFTER, retryAfter).body(error);
  }
}
