export type AnalyticsEvent =
  | "resume_click"
  | "email_click"
  | "linkedin_click"
  | "github_click"
  | "case_study_click"
  | "scroll_depth";

export function trackEvent(name: AnalyticsEvent, payload?: Record<string, unknown>) {
  try {
    // Replace with your analytics provider; this is a safe default
    (window as any).walshAnalytics = (window as any).walshAnalytics || [];
    (window as any).walshAnalytics.push({ name, payload, ts: Date.now() });
    // eslint-disable-next-line no-console
    if (import.meta.env.DEV) console.debug("analytics", name, payload);
  } catch {
    // no-op
  }
}


