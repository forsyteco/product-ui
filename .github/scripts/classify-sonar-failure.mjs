import { readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const sonarCloudAuthFailure =
  /https:\/\/(?:api\.)?sonarcloud\.io\/\S* failed with HTTP (?:401|403)\b/;

const analysisStarted =
  /Starting SonarScanner Engine|Load global settings|ANALYSIS SUCCESSFUL|QUALITY GATE STATUS|Indexing files|Sensor /;

export function isPreAnalysisSonarCloudAuthFailure(log) {
  if (!sonarCloudAuthFailure.test(log)) {
    return false;
  }
  return !analysisStarted.test(log);
}

export function shouldIgnoreSonarFailure(log, eventName) {
  return eventName === "pull_request" && isPreAnalysisSonarCloudAuthFailure(log);
}

function main() {
  const logPath = process.argv[2];
  const eventName = process.argv[3] ?? "";
  if (!logPath) {
    console.error("Usage: classify-sonar-failure.mjs <log-file> <github-event-name>");
    process.exit(1);
  }

  const log = readFileSync(logPath, "utf8");
  if (shouldIgnoreSonarFailure(log, eventName)) {
    console.log(
      "::warning::SonarCloud returned HTTP 401/403 before analysis started. The pull request check is not failed. Replace the SONAR_TOKEN secret to restore scans.",
    );
    process.exit(0);
  }

  console.error(
    "SonarQube scan failed. Authentication errors are ignored only when SonarCloud returns HTTP 401/403 before analysis starts on a pull request.",
  );
  process.exit(1);
}

const isDirectRun =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  main();
}