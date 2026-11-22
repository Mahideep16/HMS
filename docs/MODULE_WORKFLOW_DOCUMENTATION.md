# CareSphere HMS — Module Workflow Documentation

## 1. End-to-End Hospital Workflows

### Workflow 1: Outpatient Lifecycle (OPD)
1. **Patient Arrival**: Receptionist enters phone/demographics $\rightarrow$ System checks for existing UHID $\rightarrow$ Assigns token.
2. **Consultation**: OPD screen chimes token $\rightarrow$ Doctor reviews history $\rightarrow$ Inputs vitals, diagnosis (ICD-10), e-prescription $\rightarrow$ Orders diagnostic tests.
3. **Billing & Dispense**: Cashier charges consultation/tests $\rightarrow$ Pharmacy receives auto-synced e-prescription $\rightarrow$ Dispenses medicines.

### Workflow 2: Inpatient Admission to Discharge (IPD)
1. **Admission Requisition**: Doctor marks patient for admission with primary admitting diagnosis.
2. **Bed Census Allocation**: Ward manager selects ward (General/ICU/Private) and vacant bed $\rightarrow$ Bed status transitions to **Occupied**.
3. **In-Ward Care**: Nurse logs Medication Administration Record (MAR), intake/output, and vitals every shift $\rightarrow$ Doctor enters daily rounds.
4. **Discharge & Final Bill**: Doctor completes discharge summary $\rightarrow$ System consolidates bed days, pharmacy charges, lab tariffs $\rightarrow$ Billing applies insurance/advance $\rightarrow$ Cashier generates final receipt $\rightarrow$ Bed marked for cleaning/vacant.

### Workflow 3: Diagnostic Laboratory Processing (LIS)
1. **Order Creation**: Doctor creates pathology order in EMR.
2. **Accessioning**: Phlebotomist draws sample $\rightarrow$ Prints barcode $\rightarrow$ Marks sample as **Collected**.
3. **Analysis**: Lab technician enters numerical values $\rightarrow$ System flags abnormal/critical values.
4. **Verification**: Pathologist reviews, approves, and attaches digital sign-off $\rightarrow$ Report published to Doctor desk and Patient portal.
