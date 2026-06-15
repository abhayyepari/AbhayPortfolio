import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav
      [class.scrolled]="scrolled"
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      [ngClass]="scrolled ? 'bg-void/90 backdrop-blur-xl border-b border-white/5 py-4' : 'py-6'">
      <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <!-- Logo -->
        <div class="font-display font-bold text-xl">
          <span class="text-accent">&lt;</span>
          <span class="text-light">AY</span>
          <span class="text-accent">/&gt;</span>
        </div>

        <!-- Desktop nav -->
        <div class="hidden md:flex items-center gap-8">
          <a *ngFor="let item of navItems"
            (click)="scrollTo(item.id)"
            class="font-mono text-sm text-ghost hover:text-neon transition-colors duration-300 cursor-pointer relative group">
            <span class="text-accent/60 text-xs">0{{item.index}}.</span>
            {{ item.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-px bg-neon group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>

        <!-- CTA -->
        <a href="mailto:abhayvyapari1998@gmail.com"
          class="hidden md:flex items-center gap-2 px-4 py-2 border border-accent/50 text-accent font-mono text-sm rounded hover:bg-accent/10 transition-all duration-300 hover:border-accent">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          Hire Me
        </a>

        <!-- Mobile menu btn -->
        <button (click)="menuOpen = !menuOpen" class="md:hidden text-ghost hover:text-light transition-colors">
          <svg *ngIf="!menuOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg *ngIf="menuOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <div *ngIf="menuOpen" class="md:hidden bg-ink/95 backdrop-blur-xl border-t border-white/5 px-6 py-4">
        <div class="flex flex-col gap-4">
          <a *ngFor="let item of navItems"
            (click)="scrollTo(item.id)"
            class="font-mono text-sm text-ghost hover:text-neon transition-colors duration-300 cursor-pointer">
            <span class="text-accent/60">0{{item.index}}.</span> {{ item.label }}
          </a>
        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  scrolled = false;
  menuOpen = false;

  navItems = [
    { index: 1, label: 'About', id: 'about' },
    { index: 2, label: 'Skills', id: 'skills' },
    { index: 3, label: 'Experience', id: 'experience' },
    { index: 4, label: 'Projects', id: 'projects' },
    { index: 5, label: 'Contact', id: 'contact' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 50;
  }

  scrollTo(id: string) {
    this.menuOpen = false;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
