export type AnalyticsEvent =
  | "resume_click"
  | "email_click"
  | "linkedin_click"
  | "github_click"
  | "case_study_click"
  | "scroll_depth";

interface AnalyticsRecord {
  name: AnalyticsEvent;
  payload?: Record<string, unknown>;
  ts: number;
}

declare global {
  interface Window {
    walshAnalytics?: AnalyticsRecord[];
  }
}

export function trackEvent(name: AnalyticsEvent, payload?: Record<string, unknown>) {
  try {
    // Replace with your analytics provider; this is a safe default
    window.walshAnalytics = window.walshAnalytics || [];
    window.walshAnalytics.push({ name, payload, ts: Date.now() });
    if (import.meta.env.DEV) {
      console.debug("analytics", name, payload);
    }
  } catch {
    // no-op
  }
}
