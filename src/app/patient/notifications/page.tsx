'use client';

import React, { useState, useEffect } from 'react';
import {
  Bell,
  Calendar,
  FlaskConical,
  Receipt,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import { getStoredNotifications } from '@/lib/notification-service';
import type { NotificationRecord } from '@/lib/notification-service';

export default function PatientNotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);

  useEffect(() => {
    const session = getPatientSession();
    if (!session) return;
    const all = getStoredNotifications();
    // Filter by patient ID or phone
    setNotifications(
      all.filter((n) => n.recipientId === session.patientId || n.recipientPhone === session.phone)
    );
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-text">Notifications & Clinical Alerts</h1>
        <p className="text-xs text-brand-text-secondary mt-0.5">
          Real-time updates regarding appointment reminders, lab result releases, and payment receipts.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white shadow-xs overflow-hidden">
        <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-xs text-brand-text">Alert Stream ({notifications.length})</span>
          <span className="text-xs text-brand-text-secondary">Synced via SMS, WhatsApp & Email</span>
        </div>

        <div className="divide-y divide-brand-border">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No new alerts in your notification queue.
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="p-5 flex items-start gap-4 hover:bg-brand-bg/40">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-light text-brand-primary shrink-0 mt-0.5">
                  {n.category === 'appointment' ? (
                    <Calendar className="h-5 w-5" />
                  ) : n.category === 'laboratory' ? (
                    <FlaskConical className="h-5 w-5" />
                  ) : (
                    <Receipt className="h-5 w-5" />
                  )}
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-brand-text">{n.title}</h3>
                    <span className="text-[11px] text-slate-400 font-mono">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-brand-text-secondary leading-relaxed">{n.message}</p>
                  <div className="pt-1 flex items-center gap-2 text-[10px]">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                      Channel: {n.channel}
                    </span>
                    <span className="text-emerald-700 font-medium flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Delivered
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
