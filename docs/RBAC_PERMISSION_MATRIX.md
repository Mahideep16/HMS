# CareSphere HMS — Role-Based Access Control (RBAC) Matrix

## 1. User Roles (20 Personas)
1. Super Administrator (`ROLE_SUPER_ADMIN`)
2. Hospital Administrator (`ROLE_HOSPITAL_ADMIN`)
3. Medical Director (`ROLE_MEDICAL_DIRECTOR`)
4. Department Head (`ROLE_HOD`)
5. Receptionist (`ROLE_RECEPTIONIST`)
6. Patient Registration Operator (`ROLE_REGISTRATION_OP`)
7. Doctor (`ROLE_DOCTOR`)
8. Nurse (`ROLE_NURSE`)
9. Pharmacist (`ROLE_PHARMACIST`)
10. Laboratory Technician (`ROLE_LAB_TECH`)
11. Radiology Technician (`ROLE_RAD_TECH`)
12. Cashier (`ROLE_CASHIER`)
13. Accountant (`ROLE_ACCOUNTANT`)
14. Billing Manager (`ROLE_BILLING_MGR`)
15. Inventory Manager (`ROLE_INVENTORY_MGR`)
16. HR Manager (`ROLE_HR_MGR`)
17. HR Staff (`ROLE_HR_STAFF`)
18. Ward Manager (`ROLE_WARD_MGR`)
19. Insurance / TPA Executive (`ROLE_TPA_EXEC`)
20. Security / Support Staff (`ROLE_SUPPORT`)

## 2. Permission Matrix (Core Capabilities)

| Role | Patient Reg | Clinical EMR | Bed Allocation | Lab Test Enter | Lab Test Sign | Pharmacy Dispense | Billing & Payment | Audit Logs |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Super Admin** | Full | View | Full | View | View | View | Full | Full |
| **Hospital Admin** | Full | View | Full | View | View | View | Full | Full |
| **Medical Director** | View | Full | Full | View | Full | View | View | Full |
| **Doctor** | View | Full | Request | Order | View | Order | View | No |
| **Nurse** | View | Vitals/MAR | Update | View | No | View | No | No |
| **Receptionist** | Full | No | View | Book | No | No | Advance | No |
| **Cashier** | View | No | View | No | No | No | Settle/Print | No |
| **Billing Manager** | View | No | View | No | No | View | Full/Refund | View |
| **Pharmacist** | View | View Rx | No | No | No | Full | POS Billing | No |
| **Lab Technician** | View | No | No | Enter | No | No | No | No |
| **Pathologist** | View | View | No | Review | Full | No | No | No |
| **TPA Executive** | View | View Summary | View | View | No | No | Claims/Preauth | No |

*Note: All permissions are strictly validated on the Django backend API service layer.*
