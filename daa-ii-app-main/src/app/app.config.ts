import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: "AIzaSyB_RvHSeLYPvDF_DVFzCV7JjCs4-y-9Ij8",
        authDomain: "da-ii-2025-3819f.firebaseapp.com",
        projectId: "da-ii-2025-3819f",
        storageBucket: "da-ii-2025-3819f.firebasestorage.app",
        messagingSenderId: "589862637915",
        appId: "1:589862637915:web:6b3ff8d0300ce640980a7e"
      })
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideAnimations(),
    provideToastr(),
    provideHttpClient(),
  ],
};
