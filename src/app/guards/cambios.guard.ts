import { CanDeactivateFn } from '@angular/router';
import type { Admin } from '../pages/admin/admin';

// "import type" evita que Admin se cargue antes de tiempo y se respete el lazy loading
export const cambiosGuard: CanDeactivateFn<Admin> = (comp) =>
    comp.hayCambios ? confirm('¿Deseas salir sin guardar?') : true;