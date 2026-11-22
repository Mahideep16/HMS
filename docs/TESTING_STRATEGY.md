# CareSphere HMS — Testing Strategy

## 1. Test Pyramids & Suites
1. **Frontend Unit & Component Testing**:
   - Framework: Vitest / Jest + React Testing Library.
   - Scope: Reusable UI primitives (`Button`, `Input`, `Badge`, `KPICard`), form validation schemas, custom hooks.
2. **Backend API & Service Testing**:
   - Framework: pytest + pytest-django.
   - Scope: Permission checks on every DRF view, double-booking prevention under concurrent requests, invoice calculation accuracy.
3. **End-to-End (E2E) Integration Testing**:
   - Framework: Playwright.
   - Core Life Cycle Tests:
     - Full Patient OPD consultation flow.
     - Inpatient Bed Admission $\rightarrow$ Nursing MAR $\rightarrow$ Discharge Settlement.
     - Lab test order $\rightarrow$ Result verify $\rightarrow$ Publish.

## 2. Automated Diagnostic Suite
The project includes a standalone diagnostic runner (`verify-all.js`) validating 49 core structural, architectural, design-token, and component integrity assertions.
