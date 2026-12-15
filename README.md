# Quantum Work Abroad Services Inc. --- Frontend Template

> **Purpose:** This repository contains the frontend template for the
> Quantum Work Abroad Services Inc. application. It provides the page
> layouts, navigation, styling, reusable visual patterns, and
> browser-side interactions that can be adapted to an existing
> application.
>
> **Important integration rule:** This is a presentation layer. When
> integrating it into an existing PHP/MySQL system, adapt the frontend
> to the existing backend. Do not replace, restructure, or weaken the
> backend to make it fit the template.

## Table of Contents

1.  [Project Overview](#1-project-overview)
2.  [Technology Stack](#2-technology-stack)
3.  [Project Structure](#3-project-structure)
4.  [Available Pages](#4-available-pages)
5.  [Layouts and Components](#5-layouts-and-components)
6.  [Frontend Development
    Guidelines](#6-frontend-development-guidelines)
7.  [Running and Testing the Static
    Template](#7-running-and-testing-the-static-template)
8.  [Backend Integration Principles](#8-backend-integration-principles)
9.  [AI Coding Agent Integration
    Prompt](#9-ai-coding-agent-integration-prompt)
10. [Integration Validation
    Checklist](#10-integration-validation-checklist)
11. [Known Limitations and Handoff
    Notes](#11-known-limitations-and-handoff-notes)

------------------------------------------------------------------------

## 1. Project Overview

This project is a static, multi-page frontend template for the Quantum
Work Abroad Services Inc. application. It is intended to provide a
consistent user interface that can later be integrated into an existing
PHP application.

The current frontend is organized as standalone HTML pages with shared
stylesheets, JavaScript files, vendor libraries, and reference component
fragments.

### Current implementation status

-   The frontend is a static HTML/CSS/JavaScript implementation.
-   The project contains multiple application, authentication, example,
    and error screens.
-   Bootstrap is used for the responsive layout and common interface
    components.
-   Shared visual elements include the application navigation, sidebar,
    footer, and page breadcrumbs.
-   Browser-side interactions are implemented with JavaScript.
-   The project is not, by itself, a PHP application or a connected
    MySQL system.
-   Static demonstration controls must not be mistaken for working
    backend features.

Use the actual source files as the final authority if this README and
the implementation ever differ.

## 2. Technology Stack

The current template uses the following technologies and libraries,
based on the project audit:

  Technology / Library     Purpose
  ------------------------ ------------------------------------------
  HTML5                    Page structure and markup
  CSS3                     Styling, layout, and responsive behavior
  JavaScript               Browser-side interactions
  Bootstrap 5.3.8          Responsive layout and UI components
  Bootstrap Icons          Interface icons
  ApexCharts               Dashboard charts
  Flatpickr                Date picker functionality
  Local fonts and images   Typography and visual assets

The template is designed to run without a frontend build step. Do not
introduce a package manager, bundler, or framework unless the project
owner explicitly requests it.

## 3. Project Structure

The following is the intended high-level organization after the frontend
reorganization. Consult the repository itself for the exact current
filenames and nested paths.

``` text
project-root/
├── index.html                 # Root entry point / dashboard redirect
├── README.md                  # Project documentation and integration guide
├── pages/
│   ├── dashboard/             # Dashboard screen
│   ├── authentication/        # Login and registration screens
│   ├── examples/              # Blank, tables, buttons/alerts, and forms
│   ├── users/                 # User-related screen(s)
│   ├── settings/              # Settings screen(s)
│   └── errors/                # 403, 404, and 500 screens
├── components/                # Static reference fragments for shared UI
├── assets/
│   ├── css/                   # Shared and page-specific stylesheets
│   ├── js/                    # Shared and page-specific JavaScript
│   ├── vendor/                # Third-party libraries and dependencies
│   └── ...                    # Images, fonts, and other static resources
└── docs/                      # Developer documentation and supporting guides
```

Some directories may contain additional nested folders. Do not rename or
move files solely to make the repository match this illustrative tree.

### Directory responsibilities

-   **`pages/`** --- Standalone HTML screens grouped by application
    area.
-   **`components/`** --- HTML fragments and reference examples for
    shared interface elements. These are not automatically included by
    plain HTML unless a loading mechanism is explicitly implemented.
-   **`assets/css/`** --- Shared visual rules and page-specific styles.
-   **`assets/js/`** --- Shared browser behavior and page-specific
    interactions.
-   **`assets/vendor/`** --- Third-party libraries, fonts, and related
    vendor resources.
-   **`docs/`** --- Developer documentation and supporting instructions.
-   **`index.html`** --- Root entry point that directs users to the
    dashboard page.

## 4. Available Pages

The current template contains 12 standalone application screens, grouped
as follows:

  Area                      Screens
  ------------------------- ------------------------------------------------
  Main application          Dashboard
  Authentication            Login, Register
  Examples / UI reference   Blank, Tables, Buttons and Alerts, Forms
  Application pages         Users, Settings
  Error handling            403 Forbidden, 404 Not Found, 500 Server Error

The exact HTML filenames should be checked in `pages/` before linking to
them or using them in application routes.

### Page conventions

-   Keep each standalone screen in its appropriate `pages/` section.
-   Use the existing shared layout and design conventions.
-   Keep page-specific styling and scripts separate when practical.
-   Use relative asset paths that are correct from the page's actual
    location.
-   Do not treat example pages as production workflows unless they have
    been connected to real application behavior.

## 5. Layouts and Components

The `components/` directory contains reference fragments for shared
layout areas, including:

-   Main application layout
-   Authentication layout
-   Navbar
-   Sidebar
-   Footer
-   Breadcrumbs

### Important: static fragments are not PHP includes

A browser does not automatically include one HTML file inside another.
Unless the project contains and uses a specific client-side loading
mechanism, files in `components/` should be treated as reference
fragments rather than dynamically rendered components.

The standalone pages currently contain the rendered markup needed to
display their layouts. Consequently, a shared layout change may need to
be applied to multiple pages until the template is integrated into a
server-side include or templating system.

When integrating into PHP, prefer the existing application's established
layout/include approach. If the application has no such convention,
propose a minimal, clearly scoped approach and obtain approval before
changing the architecture.

## 6. Frontend Development Guidelines

### Adding a page

1.  Identify the closest existing page in `pages/` to use as a visual
    reference.
2.  Copy only the required page structure and preserve the established
    layout.
3.  Update the page title, breadcrumb, active navigation state, and page
    content.
4.  Reuse existing CSS classes and vendor components where possible.
5.  Add page-specific CSS or JavaScript only when the behavior cannot
    reasonably belong in shared files.
6.  Verify all relative paths to CSS, JavaScript, fonts, and images.
7.  Test the page at desktop and mobile widths.

### CSS

-   Prefer existing design tokens, variables, and shared classes over
    one-off overrides.
-   Keep global styles in the shared stylesheet and screen-specific
    rules in the relevant page stylesheet.
-   Avoid broad selectors that unintentionally affect unrelated pages.
-   Avoid adding duplicate Bootstrap rules or overriding vendor files
    directly.
-   Do not edit minified vendor CSS as a shortcut for application
    styling.

### JavaScript

-   Put shared shell behavior in the shared application scripts.
-   Keep dashboard-only behavior in dashboard-specific scripts.
-   Keep authentication-only behavior in authentication-specific
    scripts.
-   Avoid loading a page-specific library or script on pages that do not
    need it.
-   Do not use frontend-only checks as a substitute for server-side
    authorization or validation.

### Assets and vendor libraries

-   Keep project-owned images, fonts, and other resources in the
    existing asset organization.
-   Keep third-party libraries under the vendor directory.
-   Do not remove or replace vendor files without checking which pages
    depend on them.
-   Preserve the existing dependency versions unless an upgrade is
    specifically approved.

### Responsive behavior

-   Follow the responsive behavior of the existing template.
-   Test navigation, sidebar behavior, dropdowns, forms, tables, and
    charts at narrow viewport widths.
-   Avoid fixed widths that cause horizontal overflow on mobile devices.

## 7. Running and Testing the Static Template

The template is intended to run as static files and does not require a
PHP server or database for its current demonstration pages.

For a quick visual check, open the root `index.html` in a browser. If
browser restrictions affect a feature or local asset, use a local static
web server already available in your development environment. Do not add
a new build system just to preview the template.

Before considering a frontend change complete, check:

-   The affected page opens.
-   Stylesheets, scripts, fonts, and images load.
-   There are no browser console errors.
-   Navigation links point to valid pages.
-   Dropdowns and other interactive controls work.
-   Mobile and desktop layouts remain usable.
-   Existing pages not involved in the change remain visually intact.

## 8. Backend Integration Principles

This frontend may be integrated into an existing PHP/MySQL application.
The existing application is the source of truth for backend
architecture, business rules, data, and security.

**The frontend must adapt to the backend---not the other way around.**

### Preserve existing backend behavior

Unless the developer explicitly approves a change, preserve:

-   PHP application structure and conventions.
-   Existing entry points, routes, and URL patterns.
-   Database schemas, tables, columns, indexes, constraints, and
    relationships.
-   Existing records and application data.
-   Database connection code and environment configuration.
-   Authentication, authorization, roles, and permissions.
-   Sessions, cookies, CSRF protections, and security headers.
-   Server-side validation and sanitization.
-   API endpoints, HTTP methods, request formats, and response formats.
-   Business rules, workflows, and existing integrations.
-   Existing logging, audit trails, and error handling.

### Do not do the following without explicit approval

-   Replace the backend with a new framework or architecture.
-   Convert a native PHP application to Laravel, Symfony, or another
    framework.
-   Rewrite working PHP files merely to make them look cleaner.
-   Rename, delete, or relocate backend files.
-   Replace backend forms or workflows with static demo controls.
-   Change database schemas or run migrations.
-   Delete, truncate, reseed, or overwrite application data.
-   Change authentication or authorization behavior.
-   Change routes or API contracts without tracing their consumers.
-   Add dependencies or build tooling unnecessarily.
-   Put database credentials, API secrets, or private configuration in
    frontend code.
-   Trust client-side validation or hidden UI controls as security
    boundaries.

### Safe integration approach

1.  Inspect the existing application before making changes.
2.  Identify the existing backend conventions and reuse them.
3.  Map each template page to the appropriate existing route or page.
4.  Reuse existing PHP layout mechanisms if available.
5.  Integrate CSS, JavaScript, fonts, and images without breaking
    existing paths.
6.  Connect forms and actions only after identifying their existing
    backend handlers.
7.  Use actual application data only through the established backend
    data-access patterns.
8.  Keep authorization and validation on the server.
9.  Test existing workflows after every meaningful integration step.

## 9. AI Coding Agent Integration Prompt

The following prompt is intended to be copied into Codex or another
coding agent when integrating this template into an existing PHP/MySQL
application.

> **Developer instruction:** Run the agent from the existing application
> workspace or provide it access to both the application and this
> template. Review the agent's proposed plan before approving
> implementation.

### Copy-ready prompt

``` text
You are working on integrating a frontend HTML/CSS/JavaScript template into an EXISTING PHP/MySQL application.

Your primary responsibility is to integrate the new frontend while preserving the existing backend.

NON-NEGOTIABLE RULE:
The existing application is the source of truth. Adapt the frontend to the existing backend. Do not rebuild, replace, modernize, or restructure the backend just to fit the template.

The template is a static multi-page frontend. It includes standalone HTML pages, shared CSS and JavaScript, vendor assets, and static reference fragments for shared interface elements. Do not assume the component fragments are dynamically included.

GENERAL SAFETY RULES
- Do not delete, overwrite, rename, or move existing backend files without explicit approval.
- Do not change database schemas, tables, columns, relationships, indexes, or data without explicit approval.
- Do not replace the existing PHP architecture with Laravel, Symfony, or another framework.
- Do not rewrite native PHP into a different architecture.
- Do not change existing routes, API contracts, authentication, authorization, sessions, CSRF protections, or business logic without approval.
- Do not replace working backend features with static demo interactions.
- Do not expose credentials, secrets, or environment configuration in frontend files.
- Keep server-side validation, authorization, and security enforcement on the backend.
- Do not install packages, introduce build tools, or add dependencies unless approved.
- Make the smallest safe change that accomplishes the approved integration.

PHASE 1 — INSPECT ONLY (NO FILE MODIFICATIONS)

First inspect both the existing application and the frontend template.

For the existing application, identify:
1. PHP version and whether it uses native PHP or a framework.
2. Project folder structure and application entry points.
3. Existing routing approach and URL patterns.
4. Existing PHP layout, include, or templating conventions.
5. Authentication, session, role, and permission handling.
6. Database connection and data-access approach.
7. Existing API endpoints and form handlers.
8. Important business workflows and integrations.
9. Existing CSS, JavaScript, and asset organization.
10. Any tests, deployment assumptions, and environment configuration.

For the frontend template, identify:
1. Available HTML pages.
2. Shared layout markup and component reference fragments.
3. CSS files and their responsibilities.
4. JavaScript files and their responsibilities.
5. Vendor libraries and versions.
6. Images, fonts, and other assets.
7. Existing interactions and any demo-only behavior.
8. Relative asset paths and dependencies between pages.

Compare the two projects and identify:
- File and folder name conflicts.
- Route and URL conflicts.
- CSS or JavaScript conflicts.
- Authentication or authorization compatibility concerns.
- Existing backend features that must remain untouched.
- Pages and components that can be reused safely.

Do not edit, create, delete, move, or rename files during this phase.

PHASE 2 — PRESENT AN INTEGRATION PLAN

Prepare a plan that explains:
1. How the template will fit into the existing PHP application.
2. Which existing backend files can remain unchanged.
3. Which frontend files will be copied, reused, or adapted.
4. Which files, if any, need to be created or modified.
5. How shared navbar, sidebar, footer, and breadcrumb markup will be handled.
6. How CSS, JavaScript, fonts, images, and vendor assets will be referenced.
7. How each frontend page will map to an existing route or page.
8. How existing authentication and permissions will control access.
9. How forms and actions will connect to existing backend handlers.
10. Potential risks, assumptions, and items requiring clarification.

For every proposed file change, state the reason and expected effect.

Prefer the application's existing PHP include or templating approach. If none exists, propose the least invasive solution rather than introducing a framework.

STOP after presenting the plan. Do not implement anything until the developer explicitly approves the plan.

PHASE 3 — INTEGRATE ONLY AFTER APPROVAL

After approval:
1. Make a backup or use the project's existing version-control workflow before substantial changes.
2. Integrate the approved template assets and pages into the existing application.
3. Reuse existing PHP layouts and include conventions where appropriate.
4. Avoid unnecessary duplication of shared layout code.
5. Preserve existing backend routes, handlers, authentication, sessions, permissions, and data access.
6. Connect each page to the correct existing route.
7. Connect forms and buttons only after confirming their intended backend handler and request format.
8. Replace static demo content with real application data only when the correct backend source is known.
9. Preserve the template's responsive behavior and visual design.
10. Keep changes limited to the approved scope.

If you discover that integration requires a database change, backend rewrite, authentication change, route contract change, destructive operation, or major architectural decision, STOP and ask for approval before proceeding.

PHASE 4 — VALIDATE

Test the integrated pages and affected workflows.

At minimum:
- Confirm all affected pages load.
- Confirm CSS, JavaScript, images, fonts, and vendor resources load.
- Check browser console errors.
- Check PHP errors and application logs where available.
- Test desktop and mobile layouts.
- Test navigation and active sidebar states.
- Test authentication and authorization using the existing application behavior.
- Test forms, validation, requests, and responses.
- Confirm unauthorized users cannot access protected pages by entering URLs directly.
- Confirm existing database interactions still work.
- Confirm no existing database schema or data was changed without approval.
- Re-test important existing workflows that were not supposed to change.

Do not claim a test passed if it was not actually performed. Clearly distinguish tested behavior from code inspection.

PHASE 5 — REPORT

Provide a final report containing:
1. Summary of the integration.
2. Files created.
3. Files modified.
4. Existing backend files and behavior preserved.
5. Frontend pages and components integrated.
6. Routes and backend handlers connected.
7. Tests performed and actual results.
8. Known issues, placeholders, and incomplete integrations.
9. Any decisions or changes still requiring developer approval.

Keep the implementation focused and conservative.

Remember: the goal is to use the template's frontend in the existing application—not to destroy or replace the existing backend to accommodate the template.
```

## 10. Integration Validation Checklist

Use this checklist during review. Mark an item complete only after it
has actually been verified.

### Before integration

-   [ ] Existing application has been inspected.
-   [ ] Existing backend architecture and conventions are documented.
-   [ ] Existing routes and workflows are identified.
-   [ ] Database structure and connection approach are understood.
-   [ ] Template pages and assets are inventoried.
-   [ ] Integration plan has been reviewed and approved.

### During integration

-   [ ] Only approved files are changed.
-   [ ] Existing backend routes and handlers are reused where
    appropriate.
-   [ ] Existing authentication and authorization are preserved.
-   [ ] Existing database schema and data are preserved.
-   [ ] Static demo controls are not presented as working backend
    features.
-   [ ] No secrets are exposed in frontend code.
-   [ ] Shared layouts and asset paths are handled consistently.

### After integration

-   [ ] All affected pages load.
-   [ ] No missing assets or unexpected console errors remain.
-   [ ] Desktop and mobile layouts have been checked.
-   [ ] Forms and backend requests have been tested.
-   [ ] Authentication and permissions have been tested.
-   [ ] Important existing workflows still work.
-   [ ] Actual test results and remaining issues are documented.

## 11. Known Limitations and Handoff Notes

-   This repository is currently a static frontend template, not a
    complete PHP/MySQL application.
-   The static component fragments are references unless a loading
    mechanism is explicitly present.
-   Standalone pages may repeat shared layout markup.
-   Demo controls may not have real destinations or backend handlers.
-   Static pages do not provide server-side authentication,
    authorization, validation, or persistence.
-   The template's visual appearance does not define the target
    application's backend architecture.
-   The target application's actual structure, routes, security rules,
    and database design must be inspected before integration.

When in doubt, preserve the existing application and ask the developer
before making a change that could affect backend behavior or data.
