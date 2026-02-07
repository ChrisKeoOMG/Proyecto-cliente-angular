import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { LavAireComponent } from './lav-aire/lav-aire.component';
import { ContactoComponent } from './contacto/contacto.component';
import { CamRefriComponent } from './cam-refri/cam-refri.component';
import { ChillersComponent } from './chillers/chillers.component';
import { FilAireComponent } from './fil-aire/fil-aire.component';
import { RefriTranspComponent } from './refri-transp/refri-transp.component';
import { MinisplitComponent } from './minisplit/minisplit.component';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    {path: 'inicio', component: InicioComponent},
    {path: 'lav-aire', component: LavAireComponent, pathMatch: 'full' },
    {path: 'contacto', component: ContactoComponent},
    {path: 'cam-refri', component: CamRefriComponent},
    {path: 'chillers', component: ChillersComponent},
    {path: 'filtaire', component: FilAireComponent},
    {path: 'ref-transp', component: RefriTranspComponent},
    {path: 'minisplit', component: MinisplitComponent}
];
