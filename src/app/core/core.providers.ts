import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import { AuthInterceptor } from './interceptors/auth.interceptor';

export const CORE_PROVIDERS = [provideHttpClient(withInterceptors([]))];
