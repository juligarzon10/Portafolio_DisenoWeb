import { Routes } from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio';
import { ContactosComponent } from './pages/contactos/contactos';
import { JulianaComponent } from './pages/juliana/juliana';
import { LisaComponent } from './pages/lisa/lisa';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'contactos', component: ContactosComponent },
  { path: 'juliana', component: JulianaComponent },
  { path: 'lisa', component: LisaComponent }
];
