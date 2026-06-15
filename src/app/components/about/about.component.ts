import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="py-32 relative">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Section header -->
        <div class="reveal flex items-center gap-4 mb-16">
          <span class="font-mono text-accent text-sm">01.</span>
          <h2 class="font-display text-4xl font-bold text-light">About Me</h2>
          <div class="flex-1 h-px bg-gradient-to-r from-accent/40 to-transparent"></div>
        </div>

        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Text -->
          <div class="reveal space-y-6">
            <p class="text-ghost text-lg leading-relaxed">
              I'm a <span class="text-light font-semibold">Senior Angular Developer</span> based in Nagpur, India,
              with over 4 years of experience crafting enterprise-grade web applications. I specialize in
              building scalable frontends that are not just functional, but delightful to use.
            </p>
            <p class="text-ghost text-lg leading-relaxed">
              Currently leading a team of 5 developers at
              <span class="text-neon font-semibold">Figment Global Solutions</span>, where I architect
              solutions using Angular 17, TypeScript, and RxJS — reducing load times by 30% and cutting
              development time by 25% through reusable component systems.
            </p>
            <p class="text-ghost text-lg leading-relaxed">
              My approach blends technical precision with a strong eye for design, ensuring every line
              of code serves both the system and the user.
            </p>

            <!-- Quick facts -->
            <div class="grid grid-cols-2 gap-4 pt-4">
              <div *ngFor="let fact of facts"
                class="flex items-center gap-3 p-4 bg-surface/50 rounded-lg border border-white/5">
                <span class="text-accent">▹</span>
                <div>
                  <div class="font-mono text-xs text-ghost">{{ fact.label }}</div>
                  <div class="text-light font-medium mt-0.5">{{ fact.value }}</div>
                </div>
              </div>
            </div>

            <!-- Social links -->
            <div class="flex gap-4 pt-2">
              <a href="https://www.linkedin.com/in/abhay-yepari-647204223/" target="_blank"
                class="flex items-center gap-2 text-ghost hover:text-accent transition-colors duration-300">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a href="mailto:abhayvyapari1998@gmail.com"
                class="flex items-center gap-2 text-ghost hover:text-neon transition-colors duration-300">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Email
              </a>
            </div>
          </div>

          <!-- Visual card -->
          <div class="reveal flex justify-center">
            <div class="relative">
              <!-- Main card -->
              <div class="w-72 h-80 neon-border rounded-2xl bg-surface/50 backdrop-blur-sm flex flex-col items-center justify-center gap-6 p-8">
                <!-- Avatar placeholder -->
                <div class="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-neon flex items-center justify-center text-white text-4xl font-display font-bold">
                  AY
                </div>
                <div class="text-center">
                  <div class="font-display text-xl font-bold text-light">Abhay Yepari</div>
                  <div class="font-mono text-sm text-ghost mt-1">Senior Angular Developer</div>
                  <div class="font-mono text-xs text-accent mt-1">&#64; Figment Global Solutions</div>
                </div>
                <div class="flex gap-3">
                  <span *ngFor="let badge of ['Angular', 'TypeScript', 'RxJS']"
                    class="px-3 py-1 bg-accent/10 border border-accent/20 text-accent font-mono text-xs rounded-full">
                    {{ badge }}
                  </span>
                </div>
              </div>

              <!-- Decorative elements -->
              <div class="absolute -top-4 -right-4 w-20 h-20 border border-neon/20 rounded-lg rotate-12"></div>
              <div class="absolute -bottom-4 -left-4 w-16 h-16 border border-accent/20 rounded-full"></div>
              <div class="absolute top-1/2 -right-8 transform -translate-y-1/2">
                <div class="w-4 h-4 rounded-full bg-neon/40 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  facts = [
    { label: 'Location', value: 'Nagpur, India' },
    { label: 'Experience', value: '4+ Years' },
    { label: 'Current Role', value: 'Team Lead' },
    { label: 'Education', value: 'MCA, 2022' },
    { label: 'Phone', value: '+91 8806111315' },
    { label: 'Languages', value: 'EN / HI / MR' },
  ];
}
