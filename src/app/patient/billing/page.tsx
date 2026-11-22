'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Receipt,
  Download,
  CreditCard,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import { getStoredInvoices, recordPayment } from '@/lib/billing-service';
import type { HospitalInvoice } from '@/lib/billing-types';

export default function PatientBillingPage() {
  const [invoices, setInvoices] = useState<HospitalInvoice[]>([]);
  const [payModalInv, setPayModalInv] = useState<HospitalInvoice | null>(null);
  const [payAmount, setPayAmount] = useState(0);

  const loadInvoices = () => {
    const session = getPatientSession();
    if (!session) return;
    const all = getStoredInvoices();
    setInvoices(all.filter((i) => i.uhid === session.uhid));
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  const handlePayOnline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payModalInv) return;

    // Simulate verified secure gateway callback
    recordPayment(payModalInv.id, payAmount, 'UPI');
    alert(`Secure Payment Gateway: ₹${payAmount} captured successfully via UPI. Official receipt issued.`);
    setPayModalInv(null);
    loadInvoices();
  };

  const totalOutstanding = invoices.reduce((acc, i) => acc + i.balanceDue, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text">Billing, Invoices & Receipts</h1>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Transparent breakdown of consultation, IPD bed stay, lab investigations, and cashless TPA settlements.
          </p>
        </div>
      </div>

      {/* Summary Banner */}
      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-brand-text-secondary">Total Outstanding Balance</span>
          <p className="text-3xl font-extrabold text-brand-text mt-1">₹{totalOutstanding.toLocaleString()}</p>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            {totalOutstanding === 0 ? 'All bills are up to date' : 'Clear pending balance online via UPI / Netbanking'}
          </p>
        </div>
        {totalOutstanding > 0 && invoices.find((i) => i.balanceDue > 0) && (
          <button
            onClick={() => {
              const pending = invoices.find((i) => i.balanceDue > 0);
              if (pending) {
                setPayModalInv(pending);
                setPayAmount(pending.balanceDue);
              }
            }}
            className="rounded-xl bg-brand-primary px-5 py-3 text-xs font-bold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
          >
            Pay Outstanding (₹{totalOutstanding.toLocaleString()})
          </button>
        )}
      </div>

      {/* Invoices List */}
      <div className="space-y-4">
        {invoices.length === 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-8 text-center text-xs text-slate-400">
            No hospital invoices generated for this account yet.
          </div>
        ) : (
          invoices.map((inv) => (
            <div key={inv.id} className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-border pb-3 gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-brand-primary">{inv.invoiceNumber}</span>
                    <span className="rounded bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                      {inv.invoiceType}
                    </span>
                  </div>
                  <p className="text-xs text-brand-text-secondary mt-0.5">Date: {inv.billingDate} • Doctor: {inv.attendingDoctor}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      inv.paymentStatus === 'paid'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {inv.paymentStatus === 'paid' ? 'Paid in Full' : `Due: ₹${inv.balanceDue.toLocaleString()}`}
                  </span>
                  <button
                    onClick={() => alert(`Downloading Invoice ${inv.invoiceNumber} with itemized GST breakdown...`)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-3 py-1.5 text-xs font-semibold text-brand-text hover:bg-brand-bg shadow-2xs"
                  >
                    <Download className="h-3.5 w-3.5 text-brand-primary" /> Invoice PDF
                  </button>
                </div>
              </div>

              {/* TPA Coverage Note */}
              {inv.insuranceDetails && (
                <div className="rounded-lg bg-blue-50 p-3 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
                  <div>
                    <strong>TPA Cashless Coverage:</strong> {inv.insuranceDetails.tpaName} (Pre-Auth: {inv.insuranceDetails.preAuthCode})
                  </div>
                  <span className="font-semibold text-blue-700 capitalize">{inv.insuranceDetails.claimStatus}</span>
                </div>
              )}

              {/* Itemized Table */}
              <div className="rounded-lg border border-brand-border overflow-x-auto">
                <table className="w-full min-w-[360px] text-left text-xs">
                  <thead className="bg-slate-50 border-b border-brand-border text-brand-text-secondary">
                    <tr>
                      <th className="py-2 px-3">Service / Charge</th>
                      <th className="py-2 px-3 text-right">Qty</th>
                      <th className="py-2 px-3 text-right">Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {inv.items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-2 px-3 font-medium text-brand-text">{item.description}</td>
                        <td className="py-2 px-3 text-right font-mono">{item.quantity}</td>
                        <td className="py-2 px-3 text-right font-mono">₹{item.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Financial Summary */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-brand-text pt-2 border-t border-brand-border gap-2">
                <div className="text-slate-500 font-mono">
                  Total: ₹{inv.totalAmount.toLocaleString()} | Advance/TPA: ₹{inv.advancePaid.toLocaleString()}
                </div>
                {inv.balanceDue > 0 && (
                  <button
                    onClick={() => {
                      setPayModalInv(inv);
                      setPayAmount(inv.balanceDue);
                    }}
                    className="rounded-lg bg-brand-primary text-white px-4 py-1.5 font-semibold hover:bg-brand-primary-dark shadow-2xs"
                  >
                    Pay Balance ₹{inv.balanceDue.toLocaleString()}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Payment Gateway Modal */}
      {payModalInv && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-brand-border animate-in fade-in zoom-in-95 text-xs space-y-4">
            <h3 className="font-bold text-base text-brand-text">Pay Hospital Bill Online</h3>
            <p className="text-brand-text-secondary">
              Invoice #{payModalInv.invoiceNumber} • Outstanding: ₹{payModalInv.balanceDue.toLocaleString()}
            </p>

            <form onSubmit={handlePayOnline} className="space-y-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Payment Amount (₹)</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={payModalInv.balanceDue}
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full rounded-lg border border-brand-border p-2 font-mono font-bold text-sm focus:border-brand-primary focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Select Payment Method</label>
                <select className="w-full rounded-lg border border-brand-border bg-white p-2 focus:border-brand-primary focus:outline-hidden">
                  <option>UPI (Google Pay / PhonePe / Paytm / BHIM)</option>
                  <option>Net Banking (SBI / HDFC / ICICI / Axis)</option>
                  <option>Debit / Credit Card</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPayModalInv(null)}
                  className="rounded-lg border border-brand-border px-4 py-2 font-medium text-brand-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-brand-primary px-4 py-2 font-semibold text-white hover:bg-brand-primary-dark shadow-2xs"
                >
                  Proceed to Pay ₹{payAmount}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
