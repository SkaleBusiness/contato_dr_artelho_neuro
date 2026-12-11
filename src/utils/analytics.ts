/**
 * LGPD-compliant interaction telemetry.
 * Emits anonymous button-click events without storing or transmitting
 * any personal or clinical patient information.
 */

export type BioInteractionAction =
  | 'whatsapp_schedule_click'
  | 'whatsapp_contact_click'
  | 'clinic_location_card_click'
  | 'clinic_address_contact_click'
  | 'skale_marketing_click';

interface DataLayerWindow extends Window {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (
    command: 'event',
    action: string,
    params?: Record<string, unknown>,
  ) => void;
  fbq?: (
    command: 'trackCustom',
    eventName: string,
    params?: Record<string, unknown>,
  ) => void;
}

export function trackBioInteraction(
  action: BioInteractionAction,
  targetLabel: string,
): void {
  if (typeof window === 'undefined') {
    return;
  }

  const payload = {
    event: 'bio_link_interaction',
    action_name: action,
    target_label: targetLabel,
    timestamp_iso: new Date().toISOString(),
  };

  try {
    const win = window as DataLayerWindow;

    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(payload);
    }

    if (typeof win.gtag === 'function') {
      win.gtag('event', action, {
        event_category: 'bio_navigation',
        event_label: targetLabel,
        non_interaction: false,
      });
    }

    if (typeof win.fbq === 'function') {
      win.fbq('trackCustom', 'BioLinkClick', {
        action_name: action,
        target_label: targetLabel,
      });
    }

    window.dispatchEvent(
      new CustomEvent('bio:interaction', {
        detail: payload,
      }),
    );
  } catch {
    // Telemetry must never block outbound navigation.
  }
}
