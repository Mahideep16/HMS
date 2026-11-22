# CareSphere HMS — Security & Healthcare Compliance Checklist

## 1. Compliance Matrix

| Regulation / Standard | Mandated Control | CareSphere HMS Architecture Implementation |
| :--- | :--- | :--- |
| **DPDP Act (India)** | Patient Data Consent & Purpose Limitation | Consent ledger for medical record access; patient data export & anonymization APIs. |
| **Clinical Establishments Act**| Authentic Record Maintenance & Retention | Immutable timestamped audit trails on every clinical, diagnosis, and billing edit. |
| **NABH Digital Standards** | Role-Based Boundary & Secure Access | Backend enforced RBAC on all endpoints; mandatory MFA for Admin, Pharmacy, and Finance. |
| **ABDM Ready** | M1/M2/M3 Interoperability Prep | UHID structure mapped to ABHA address standard; HL7/FHIR diagnostic resource mapping. |

## 2. Technical Security Controls
- **Transport**: Strict HTTPS enforcement, HSTS headers, secure SSL termination.
- **Session Protection**: `HttpOnly`, `SameSite=Strict`, `Secure` cookies with 30-minute idle expiration.
- **CSRF Defense**: Cryptographic token matching on all mutating HTTP methods (`POST`, `PUT`, `DELETE`).
- **Input Sanitization**: Dual-layer validation via client Zod schemas and backend DRF model serializers.
- **Database Hardening**: Parameterized SQL queries preventing SQL Injection; password hashing via Argon2 / PBKDF2.
- **Audit Non-Repudiation**: Append-only log recording actor ID, IP address, user-agent, target record ID, and delta changes.
