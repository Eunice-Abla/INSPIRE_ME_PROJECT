import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { NouvellesCitations } from './pages/nouvelles-citations/nouvelles-citations';
import { Profil } from './pages/profil/profil';
import { Contact } from './pages/contact/contact';
import { Donate } from './pages/donate/donate';

const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'add', component: NouvellesCitations },
  { path: 'profile', component: Profil },
  { path: 'contact', component: Contact },
  { path: 'donate', component: Donate },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
