import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { CitationCard } from './components/citation-card/citation-card';
import { Accueil } from './pages/accueil/accueil';
import { NouvellesCitations } from './pages/nouvelles-citations/nouvelles-citations';
import { Profil } from './pages/profil/profil';
import { Contact } from './pages/contact/contact';
import { Donate } from './pages/donate/donate';

@NgModule({
  declarations: [
    App,
    Navbar,
    Footer,
    CitationCard,
    Accueil,
    NouvellesCitations,
    Profil,
    Contact,
    Donate
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
