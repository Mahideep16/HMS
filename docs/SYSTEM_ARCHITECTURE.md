# CareSphere HMS — System Architecture

## 1. Modular Monolithic Architecture

CareSphere utilizes a modular monolithic backend (Django REST Framework) paired with a responsive Next.js 15 App Router frontend. This prevents microservice sprawl while maintaining strict architectural boundaries.

```mermaid
flowchart TD
    subgraph ClientLayer["Frontend Clients (Next.js 15)"]
        WEB["Public Hospital Website\n(:3000)"]
        PORTAL["Patient Portal\n(:3000/portal)"]
        HMS["Internal HMS Suite\n(:3000/dashboard)"]
    end

    subgraph GatewayLayer["Gateway & Security"]
        NGINX["Nginx Reverse Proxy / SSL Termination"]
        AUTH_GUARD["Session Guard & CSRF Validator"]
    end

    subgraph ServiceLayer["Django Backend Applications (/api/v1/)"]
        APP_AUTH["apps.authentication"]
        APP_PAT["apps.patients"]
        APP_APT["apps.appointments"]
        APP_OPD["apps.opd_clinical"]
        APP_IPD["apps.ipd_beds"]
        APP_LAB["apps.laboratory"]
        APP_PHARM["apps.pharmacy"]
        APP_BILL["apps.billing_finance"]
        APP_AUDIT["apps.audit_compliance"]
    end

    subgraph DataLayer["Persistence & Queue"]
        PG[("PostgreSQL 16\n(Primary Relational Store)")]
        REDIS[("Redis 7\n(Cache & Celery Broker)")]
        CELERY["Celery Workers\n(Async Tasks & Alerts)"]
        S3["S3 Storage\n(Encrypted Scans & Reports)"]
    end

    ClientLayer --> NGINX
    NGINX --> AUTH_GUARD
    AUTH_GUARD --> ServiceLayer
    ServiceLayer --> PG
    ServiceLayer --> REDIS
    REDIS --> CELERY
    ServiceLayer --> S3
```

## 2. Service Layer Design Pattern
In accordance with production standards, business logic is strictly decoupled:
- **Views**: Handle HTTP protocol concerns, serialization parsing, and response formatting.
- **Serializers**: Handle request payload validation and response schema definition.
- **Service Functions (`apps/*/services.py`)**: Execute domain workflows, multi-table database transactions, and audit events.
- **Models**: Enforce database constraints, field types, and foreign key relationships.
