'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  UserPlus,
  Search,
  Phone,
  MapPin,
  AlertTriangle,
  ChevronRight,
  Filter,
  Camera,
  X,
  UploadCloud,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { getStoredPatients } from '@/lib/patient-service';
import type { Patient } from '@/lib/types';

export default function PatientsDirectoryPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('all');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('all');
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [photoNotification, setPhotoNotification] = useState<string | null>(null);
  const [photoForm, setPhotoForm] = useState({
    title: '',
    stage: 'Before Treatment',
    site: '',
    imageUrl: '',
    observations: '',
  });

  useEffect(() => {
    setPatients(getStoredPatients());
  }, []);

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.uhid.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm);

    const matchesGender =
      genderFilter === 'all' || patient.gender.toLowerCase() === genderFilter.toLowerCase();

    const matchesBlood =
      bloodGroupFilter === 'all' || patient.bloodGroup === bloodGroupFilter;

    return matchesSearch && matchesGender && matchesBlood;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header and Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-brand-text">
              Patient Registry (UHID Master)
            </h1>
            <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-bold text-brand-primary">
              {patients.length} Registered
            </span>
          </div>
          <p className="mt-0.5 text-xs sm:text-sm text-brand-text-secondary">
            Centralized hospital patient master records, demographic index, and clinical history
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPhotoModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3.5 py-2 text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <Camera className="h-4 w-4 text-emerald-700" />
            <span>Upload Clinical Photo</span>
          </button>

          <Link href="/dashboard/patients/register">
            <Button variant="primary" size="md" className="shadow-xs flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              <span>Register New Patient</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card padding="sm" className="bg-white">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-text-secondary" />
            <input
              type="search"
              placeholder="Search by UHID, patient name, or mobile number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-brand-border bg-brand-bg/40 py-2 pl-9 pr-3 text-xs sm:text-sm text-brand-text placeholder:text-brand-text-secondary/70 focus:bg-white focus-ring transition-all"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-brand-text-secondary">
              <Filter className="h-3.5 w-3.5" />
              <span>Filter:</span>
            </div>

            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 text-xs font-medium text-brand-text focus-ring cursor-pointer"
            >
              <option value="all">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <select
              value={bloodGroupFilter}
              onChange={(e) => setBloodGroupFilter(e.target.value)}
              className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 text-xs font-medium text-brand-text focus-ring cursor-pointer"
            >
              <option value="all">All Blood Groups</option>
              <option value="A+">A+</option>
              <option value="B+">B+</option>
              <option value="O+">O+</option>
              <option value="AB+">AB+</option>
              <option value="O-">O-</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Patient Directory Table */}
      <div className="overflow-hidden rounded-xl border border-brand-border bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-xs border-collapse">
            <thead className="bg-brand-light/80 text-brand-dark uppercase tracking-wider text-[11px] font-semibold border-b border-brand-border">
              <tr>
                <th scope="col" className="px-4 py-3">Patient UHID</th>
                <th scope="col" className="px-4 py-3">Patient Name</th>
                <th scope="col" className="px-4 py-3">Age / Gender</th>
                <th scope="col" className="px-4 py-3">Blood Group</th>
                <th scope="col" className="px-4 py-3">Phone & Location</th>
                <th scope="col" className="px-4 py-3">Allergies / History</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/60">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-brand-text-secondary">
                    No patient records found matching the search criteria.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => {
                  const birthYear = new Date(patient.dob).getFullYear();
                  const age = new Date().getFullYear() - birthYear;

                  return (
                    <tr
                      key={patient.id}
                      className="hover:bg-brand-bg/50 transition-colors"
                    >
                      {/* UHID */}
                      <td className="px-4 py-3 font-mono font-bold text-brand-primary whitespace-nowrap">
                        {patient.uhid}
                      </td>

                      {/* Name */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-light font-bold text-brand-primary text-xs">
                            {patient.firstName[0]}
                            {patient.lastName[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-brand-text">
                              {patient.firstName} {patient.lastName}
                            </p>
                            {patient.email && (
                              <p className="text-[10px] text-brand-text-secondary truncate max-w-[140px]">
                                {patient.email}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Age / Gender */}
                      <td className="px-4 py-3 text-brand-text whitespace-nowrap">
                        {age} yrs / {patient.gender}
                      </td>

                      {/* Blood Group */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center justify-center rounded-md bg-red-50 border border-red-200 px-2 py-0.5 font-mono font-bold text-xs text-red-700">
                          {patient.bloodGroup}
                        </span>
                      </td>

                      {/* Phone & Location */}
                      <td className="px-4 py-3 text-brand-text-secondary whitespace-nowrap">
                        <div className="flex items-center gap-1 font-mono text-brand-text">
                          <Phone className="h-3 w-3 text-brand-text-secondary" />
                          <span>{patient.phone}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] mt-0.5">
                          <MapPin className="h-3 w-3 text-brand-text-secondary" />
                          <span>{patient.city}, {patient.state}</span>
                        </div>
                      </td>

                      {/* Allergies / Medical History */}
                      <td className="px-4 py-3 text-xs max-w-xs">
                        {patient.allergies && patient.allergies !== 'None' ? (
                          <span className="inline-flex items-center gap-1 text-red-700 bg-red-50 border border-red-200 px-1.5 py-0.2 rounded text-[10px] font-medium">
                            <AlertTriangle className="h-3 w-3" />
                            {patient.allergies}
                          </span>
                        ) : (
                          <span className="text-brand-text-secondary text-[11px]">No known drug allergies</span>
                        )}
                        {patient.medicalHistory && (
                          <p className="text-[10px] text-brand-text-secondary truncate mt-0.5">
                            {patient.medicalHistory}
                          </p>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        {patient.status === 'in-treatment' ? (
                          <Badge variant="warning">In Treatment</Badge>
                        ) : patient.status === 'discharged' ? (
                          <Badge variant="default">Discharged</Badge>
                        ) : (
                          <Badge variant="success">Active</Badge>
                        )}
                      </td>

                      {/* Action */}
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Link
                          href={`/dashboard/appointments?patientId=${patient.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:text-brand-dark hover:underline"
                        >
                          <span>Book Slot</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {photoNotification && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-900 font-semibold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{photoNotification}</span>
          </div>
          <button onClick={() => setPhotoNotification(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* UPLOAD CLINICAL PHOTOGRAPHY RECORD MODAL (Exact match from reference screenshot) */}
      {isPhotoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Upload Clinical Photography Record</h3>
                <p className="text-[11px] text-slate-500">Before & After Clinical Treatment / Wound Healing Documentation</p>
              </div>
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsPhotoModalOpen(false);
                setPhotoNotification(`Clinical photography record "${photoForm.title || 'Wound Snapshot'}" saved to EMR dossier!`);
                setTimeout(() => setPhotoNotification(null), 4000);
              }}
              className="space-y-3.5 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Photo Title</label>
                <input
                  type="text"
                  required
                  value={photoForm.title}
                  onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })}
                  placeholder="e.g. Bilateral knee joint swelling Day 1 / Surgical Port Site"
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Treatment Stage</label>
                  <select
                    value={photoForm.stage}
                    onChange={(e) => setPhotoForm({ ...photoForm, stage: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>Before Treatment</option>
                    <option>Mid-Course Evaluation</option>
                    <option>Post-Procedure / Discharge</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Anatomical Site</label>
                  <input
                    type="text"
                    value={photoForm.site}
                    onChange={(e) => setPhotoForm({ ...photoForm, site: e.target.value })}
                    placeholder="e.g. Lumbar spine, Knee, Scalp, Abdomen"
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Image URL / Clinical Camera Snapshot</label>
                <input
                  type="text"
                  value={photoForm.imageUrl}
                  onChange={(e) => setPhotoForm({ ...photoForm, imageUrl: e.target.value })}
                  placeholder="https://... (or leave for sample clinical image)"
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Clinical Observations & Physical Signs</label>
                <textarea
                  rows={3}
                  value={photoForm.observations}
                  onChange={(e) => setPhotoForm({ ...photoForm, observations: e.target.value })}
                  placeholder="Describe erythema, scaling, ROM restriction, or swelling reduction..."
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsPhotoModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-5 py-2.5 text-xs font-bold transition-colors shadow-sm cursor-pointer"
                >
                  Save Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
