import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { shouldIgnoreSonarFailure } from "./classify-sonar-failure.mjs";

const tokenRejectedLog = [
  "INFO  Communicating with SonarQube Cloud",
  "INFO  JRE provisioning: os[linux], arch[x86_64]",
  "ERROR Failed to query JRE metadata: GET https://api.sonarcloud.io/analysis/jres?os=linux&arch=x86_64 failed with HTTP 403 Forbidden. Please check the property sonar.token or the environment variable SONAR_TOKEN.",
  "INFO  EXECUTION FAILURE",
].join("\n");

describe("when SonarCloud rejects the token before analysis", () => {
  it("should ignore the failure on a pull request", () => {
    // Arrange
    const log = tokenRejectedLog;

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "pull_request");

    // Assert
    assert.equal(ignore, true);
  });

  it("should still fail a push to main", () => {
    // Arrange
    const log = tokenRejectedLog;

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "push");

    // Assert
    assert.equal(ignore, false);
  });

  it("should ignore an HTTP 401 from SonarCloud before analysis on a pull request", () => {
    // Arrange
    const log =
      "ERROR GET https://sonarcloud.io/api/server/version failed with HTTP 401 Unauthorized\nINFO  EXECUTION FAILURE";

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "pull_request");

    // Assert
    assert.equal(ignore, true);
  });
});

describe("when the scanner gets past authentication", () => {
  it("should fail the job when the quality gate fails", () => {
    // Arrange
    const log = [
      "INFO  Starting SonarScanner Engine...",
      "INFO  Load global settings",
      "INFO  ANALYSIS SUCCESSFUL",
      "ERROR QUALITY GATE STATUS: FAILED",
      "INFO  EXECUTION FAILURE",
    ].join("\n");

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "pull_request");

    // Assert
    assert.equal(ignore, false);
  });

  it("should fail the job when analysis crashes", () => {
    // Arrange
    const log = ["INFO  Starting SonarScanner Engine...", "ERROR Java heap space", "INFO  EXECUTION FAILURE"].join(
      "\n",
    );

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "pull_request");

    // Assert
    assert.equal(ignore, false);
  });

  it("should fail the job when HTTP 403 appears after analysis has started", () => {
    // Arrange
    const log = [
      "INFO  Starting SonarScanner Engine...",
      "ERROR GET https://api.sonarcloud.io/api/ce/submit failed with HTTP 403 Forbidden",
      "INFO  EXECUTION FAILURE",
    ].join("\n");

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "pull_request");

    // Assert
    assert.equal(ignore, false);
  });

  it("should fail the job when the failure is not an HTTP 401 or 403 from SonarCloud", () => {
    // Arrange
    const log = "ERROR Scanner crashed before communicating with SonarCloud\nINFO  EXECUTION FAILURE";

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "pull_request");

    // Assert
    assert.equal(ignore, false);
  });

  it("should fail the job when HTTP 403 comes from a host other than SonarCloud", () => {
    // Arrange
    const log =
      "ERROR GET https://example.invalid/analysis/jres failed with HTTP 403 Forbidden\nINFO  EXECUTION FAILURE";

    // Act
    const ignore = shouldIgnoreSonarFailure(log, "pull_request");

    // Assert
    assert.equal(ignore, false);
  });
});