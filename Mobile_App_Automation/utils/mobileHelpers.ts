/**
 * Shared mobile helper utilities for cross-platform Appium / WebdriverIO tests.
 */
export function isAndroid(): boolean {
  return driver.isAndroid;
}

export function isIOS(): boolean {
  return driver.isIOS;
}

/**
 * Returns a platform-appropriate locator string for text matching.
 */
export function byExactText(text: string): string {
  if (isAndroid()) {
    return `android=new UiSelector().text("${text}")`;
  }
  return `-ios predicate string:label == "${text}" OR name == "${text}"`;
}

/**
 * Returns a locator for a text element contained inside a parent accessibility ID container.
 */
export function byChildText(parentAccessibilityId: string, text: string): string {
  if (isAndroid()) {
    return `//*[@content-desc="${parentAccessibilityId}"]//*[@text="${text}"]`;
  }
  return `//XCUIElementTypeOther[@name="${parentAccessibilityId}"]//*[@label="${text}" or @name="${text}"]`;
}

/**
 * Parses a numeric count from a cart badge text value.
 */
export function parseBadgeCount(rawText: string): number {
  const digits = rawText.trim().match(/\d+/);
  return digits ? Number.parseInt(digits[0], 10) : 0;
}

/**
 * Terminates and relaunches the app under test to ensure a clean test state.
 */
export async function resetAppState(appIdentifier: string): Promise<void> {
  try {
    await driver.terminateApp(appIdentifier);
  } catch {
    // App may not be running yet; proceed to activate.
  }
  await driver.activateApp(appIdentifier);
}
