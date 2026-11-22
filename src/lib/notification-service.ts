export interface NotificationRecord {
  id: string;
  recipientId: string; // Patient ID or Staff ID
  recipientPhone: string;
  recipientEmail?: string;
  category: 'appointment' | 'laboratory' | 'pharmacy' | 'billing' | 'admission' | 'discharge' | 'security';
  title: string;
  message: string;
  channel: 'SMS' | 'WhatsApp' | 'Email' | 'In-App';
  status: 'sent' | 'delivered' | 'read';
  timestamp: string;
  actionUrl?: string;
}

const NOTIFICATIONS_STORAGE_KEY = 'caresphere_notifications_stream';

export const INITIAL_NOTIFICATIONS: NotificationRecord[] = [
  {
    id: 'notif-001',
    recipientId: 'pat-001',
    recipientPhone: '9845012345',
    category: 'appointment',
    title: 'Appointment Scheduled Successfully',
    message: 'Your Cardiology consultation with Dr. Suresh Mehta is confirmed for 2026-11-13 at 09:00 AM. Token #T-001.',
    channel: 'SMS',
    status: 'delivered',
    timestamp: '2026-11-12 05:30 PM',
    actionUrl: '/patient/appointments',
  },
  {
    id: 'notif-002',
    recipientId: 'pat-001',
    recipientPhone: '9845012345',
    category: 'laboratory',
    title: 'Lab Report Verified & Available',
    message: 'Your Cardiac Troponin-T hs & CK-MB results have been verified by Dr. Anita Desai and are ready for download.',
    channel: 'WhatsApp',
    status: 'delivered',
    timestamp: '2026-11-13 09:20 AM',
    actionUrl: '/patient/medical-records',
  },
  {
    id: 'notif-003',
    recipientId: 'pat-001',
    recipientPhone: '9845012345',
    category: 'billing',
    title: 'Payment Receipt Issued',
    message: 'We have received ₹10,000 via Star Health Cashless TPA for Invoice #INV-2026-00812.',
    channel: 'Email',
    status: 'delivered',
    timestamp: '2026-11-13 10:15 AM',
    actionUrl: '/patient/billing',
  },
];

export function getStoredNotifications(): NotificationRecord[] {
  if (typeof window === 'undefined') return INITIAL_NOTIFICATIONS;
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(INITIAL_NOTIFICATIONS));
      return INITIAL_NOTIFICATIONS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
}

export function saveNotifications(notifications: NotificationRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications));
  } catch (e) {
    console.error('Failed to save notifications', e);
  }
}

export function dispatchNotification(payload: Omit<NotificationRecord, 'id' | 'timestamp' | 'status'>): NotificationRecord {
  const list = getStoredNotifications();
  const newNotif: NotificationRecord = {
    ...payload,
    id: `notif-${Date.now()}`,
    timestamp: new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }),
    status: 'delivered',
  };

  saveNotifications([newNotif, ...list]);
  return newNotif;
}
