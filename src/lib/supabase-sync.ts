import { supabase, isSupabaseConfigured } from './supabase';
import type { Patient, Appointment } from './types';

/**
 * Enterprise Data Sync Layer:
 * Seamlessly writes to Supabase Cloud DB when configured,
 * while maintaining local cache for offline reliability.
 */

export async function syncPatientToCloud(patient: Patient) {
  if (!isSupabaseConfigured()) {
    return { synced: false, reason: 'Supabase credentials not configured in env' };
  }

  try {
    const { data, error } = await supabase.from('patients').upsert(
      {
        uhid: patient.uhid,
        first_name: patient.firstName,
        last_name: patient.lastName,
        dob: patient.dob,
        gender: patient.gender,
        blood_group: patient.bloodGroup,
        phone: patient.phone,
        email: patient.email || null,
        address: patient.address,
        city: patient.city,
        state: patient.state,
        pincode: patient.pincode,
        emergency_contact_name: patient.emergencyContactName,
        emergency_contact_phone: patient.emergencyContactPhone,
        emergency_contact_relation: patient.emergencyContactRelation,
        allergies: patient.allergies || 'None reported',
        medical_history: patient.medicalHistory || 'None',
        insurance_provider: patient.insuranceProvider || null,
        policy_number: patient.policyNumber || null,
        status: patient.status || 'registered',
      },
      { onConflict: 'uhid' }
    );

    if (error) {
      console.warn('Cloud sync warning:', error.message);
      return { synced: false, error };
    }

    return { synced: true, data };
  } catch (err: any) {
    console.warn('Network sync exception:', err);
    return { synced: false, error: err };
  }
}

export async function syncAppointmentToCloud(appointment: Appointment) {
  if (!isSupabaseConfigured()) {
    return { synced: false, reason: 'Supabase credentials not configured in env' };
  }

  try {
    const { data, error } = await supabase.from('appointments').insert({
      patient_uhid: appointment.uhid,
      patient_name: appointment.patientName,
      doctor_name: appointment.doctorName,
      department: appointment.department,
      appointment_date: appointment.date,
      time_slot: appointment.time,
      token_number: parseInt(appointment.tokenNumber || '1', 10),
      visit_type: appointment.type || 'Consultation',
      status: appointment.status || 'confirmed',
      chief_complaints: appointment.chiefComplaint || null,
    });

    if (error) {
      console.warn('Cloud sync warning:', error.message);
      return { synced: false, error };
    }

    return { synced: true, data };
  } catch (err: any) {
    console.warn('Network sync exception:', err);
    return { synced: false, error: err };
  }
}
