# Pawandhamdarshanandholidays

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.24.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Backend API

Start the unified backend from the repository's `backend` directory with `.\run-backend.ps1`. When the frontend is opened on `localhost` or `127.0.0.1`, it sends API requests to `http://localhost:9091`. Other hosts default to `https://paawan-dham-darshan-and-holidays.cloud.run`. Both use the existing `/auth` and `/api/...` routes. Set `globalThis.PDDH_API_URL` to override the selected API origin.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Management

Admin, Staff, CEO, and Manager users can access the customer directory at `/portal/user-directory` and the combined bookings and enquiries dashboard at `/portal/management`. Catalog image fields accept a public image URL or a local PNG, JPEG, GIF, or WebP file up to 5 MB.
