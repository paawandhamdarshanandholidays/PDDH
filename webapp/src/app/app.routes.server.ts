import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // These pages depend on browser session state and cannot be rendered during
  // a build-time prerender. Render them in the browser after navigation.
  { path: 'staff/dashboard', renderMode: RenderMode.Client },
  { path: 'customer/dashboard', renderMode: RenderMode.Client },
  { path: 'admin/dashboard', renderMode: RenderMode.Client },
  { path: 'manager/dashboard', renderMode: RenderMode.Client },
  { path: 'ceo/dashboard', renderMode: RenderMode.Client },
  { path: 'portal/bookings', renderMode: RenderMode.Client },
  { path: 'portal/my-bookings', renderMode: RenderMode.Client },
  { path: 'portal/management', renderMode: RenderMode.Client },
  { path: 'portal/users', renderMode: RenderMode.Client },
  { path: 'portal/user-directory', renderMode: RenderMode.Client },
  { path: 'portal/profile', renderMode: RenderMode.Client },
  { path: 'admin/trips', renderMode: RenderMode.Client },
  { path: 'admin/content', renderMode: RenderMode.Client },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
