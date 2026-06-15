import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
  ],
  template: `
    <div class="relative min-h-screen bg-void">
      <!-- Animated background orbs -->
      <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse-slow"></div>
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-neon/5 blur-3xl animate-pulse-slow" style="animation-delay: 2s"></div>
        <div class="absolute top-3/4 left-1/2 w-64 h-64 rounded-full bg-amber/5 blur-3xl animate-pulse-slow" style="animation-delay: 4s"></div>
      </div>

      <app-navbar></app-navbar>

      <main class="relative z-10">
        <app-hero></app-hero>
        <app-about></app-about>
        <app-skills></app-skills>
        <app-experience></app-experience>
        <app-projects></app-projects>
        <app-contact></app-contact>
      </main>

      <!-- Footer -->
      <footer class="relative z-10 border-t border-white/5 py-8 text-center">
        <!-- <p class="font-mono text-sm text-ghost">
          <span class="text-accent">&#60;</span>
          Crafted with Angular 17 + Tailwind CSS by Abhay Yepari
          <span class="text-accent">/&#62;</span>
        </p> -->
      </footer>

      <!-- Scroll to top -->
      <button
        *ngIf="showScrollTop"
        (click)="scrollToTop()"
        class="fixed bottom-8 right-8 z-50 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg shadow-accent/30 hover:bg-accent/80 transition-all duration-300 hover:scale-110">
        <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
        </svg>
      </button>
    </div>
  `,
})
export class AppComponent implements OnInit {
  showScrollTop = false;

  ngOnInit() {
    this.initRevealObserver();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.showScrollTop = window.scrollY > 500;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  initRevealObserver() {
    setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1 }
      );

      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 100);
  }
}
