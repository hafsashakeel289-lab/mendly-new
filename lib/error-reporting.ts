export interface SafeErrorReport {
  scope: string;
  message: string;
  digest?: string;
}

/**
 * Logs a sanitized error event and optionally forwards it to a configured
 * server webhook (ERROR_MONITORING_WEBHOOK_URL) without exposing secrets or PII.
 */
export async function reportError(report: SafeErrorReport): Promise<void> {
  const payload = {
    scope: report.scope.slice(0, 64),
    message: report.message.slice(0, 240),
    digest: report.digest ? report.digest.slice(0, 64) : undefined,
    timestamp: new Date().toISOString(),
  };

  console.error('app_error', JSON.stringify(payload));

  const webhook = process.env.ERROR_MONITORING_WEBHOOK_URL?.trim();
  if (!webhook || !/^https:\/\//.test(webhook) || webhook.includes('[')) {
    return;
  }

  try {
    await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    // Monitoring failures must never crash user requests.
  }
}
