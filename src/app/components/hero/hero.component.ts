import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      <!-- Floating particles -->
      <div class="absolute inset-0 pointer-events-none">
        <div *ngFor="let p of particles"
          class="absolute rounded-full bg-accent/20 animate-float"
          [style.width.px]="p.size"
          [style.height.px]="p.size"
          [style.left]="p.left"
          [style.top]="p.top"
          [style.animationDuration]="p.duration"
          [style.animationDelay]="p.delay">
        </div>
      </div>

      <!-- Hero gradient -->
      <div class="absolute inset-0 bg-hero-gradient pointer-events-none"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <!-- Text content -->
        <div class="space-y-8 animate-slide-up">
          <!-- <div class="inline-flex items-center gap-3 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full">
            <span class="w-2 h-2 bg-neon rounded-full animate-pulse"></span>
            <span class="font-mono text-sm text-ghost">Available for opportunities</span>
          </div> -->

          <div>
            <p class="font-mono text-accent text-sm mb-3 mt-5">Hello, I'm</p>
            <h1 class="font-display text-6xl lg:text-8xl font-bold leading-none">
              <span class="text-light">Abhay</span><br>
              <span class="gradient-text">Yepari</span>
            </h1>
          </div>

          <div class="flex items-center gap-2 font-mono text-xl text-ghost">
            <span>&#60;</span>
            <span class="text-neon cursor">{{ currentRole }}</span>
            <span>/&#62;</span>
          </div>

          <p class="text-ghost text-lg leading-relaxed max-w-lg">
            Crafting scalable, high-performance web applications with Angular & TypeScript.
            4+ years of engineering excellence with a passion for clean code and beautiful UIs.
          </p>

          <div class="flex flex-wrap gap-4">
            <button
              (click)="scrollTo('projects')"
              class="px-8 py-4 bg-accent text-white font-display font-semibold rounded-lg hover:bg-accent/80 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/30">
              View My Work
            </button>
            <button
              (click)="scrollTo('contact')"
              class="px-8 py-4 border border-white/20 text-light font-display font-semibold rounded-lg hover:border-neon hover:text-neon transition-all duration-300">
              Get In Touch
            </button>
          </div>

          <!-- Stats -->
          <div class="flex gap-8 pt-4">
            <div *ngFor="let stat of stats">
              <div class="font-display text-3xl font-bold gradient-text">{{ stat.value }}</div>
              <div class="font-mono text-xs text-ghost mt-1">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- Code card -->
        <div class="hidden lg:block animate-fade-in" style="animation-delay: 0.4s">
          <div class="relative">
            <!-- Glow effect -->
            <div class="absolute inset-0 bg-accent/10 blur-3xl rounded-3xl"></div>

            <div class="relative neon-border rounded-2xl bg-ink/80 backdrop-blur-sm overflow-hidden">
              <!-- Terminal header -->
              <div class="flex items-center gap-2 px-6 py-4 bg-surface/50 border-b border-white/5">
                <div class="w-3 h-3 rounded-full bg-red-500/70"></div>
                <div class="w-3 h-3 rounded-full bg-amber/70"></div>
                <div class="w-3 h-3 rounded-full bg-neon/70"></div>
                <span class="ml-4 font-mono text-xs text-ghost">abhay.profile.ts</span>
              </div>

              <!-- Code content -->
              <div class="p-6 font-mono text-sm space-y-1">
                <div><span class="text-accent">const</span> <span class="text-neon">developer</span> <span class="text-ghost">=</span> <span class="text-amber">&#123;</span></div>
                <div class="pl-6"><span class="text-light">name</span><span class="text-ghost">:</span> <span class="text-green-400">'Abhay Yepari'</span><span class="text-ghost">,</span></div>
                <div class="pl-6"><span class="text-light">role</span><span class="text-ghost">:</span> <span class="text-green-400">'Senior Angular Developer'</span><span class="text-ghost">,</span></div>
                <div class="pl-6"><span class="text-light">experience</span><span class="text-ghost">:</span> <span class="text-purple-400">4</span><span class="text-ghost">,</span></div>
                <div class="pl-6"><span class="text-light">location</span><span class="text-ghost">:</span> <span class="text-green-400">'Nagpur, India'</span><span class="text-ghost">,</span></div>
                <div class="pl-6"><span class="text-light">skills</span><span class="text-ghost">:</span> <span class="text-amber">[</span></div>
                <div class="pl-12 text-green-400">'Angular 17'<span class="text-ghost">,</span></div>
                <div class="pl-12 text-green-400">'TypeScript'<span class="text-ghost">,</span></div>
                <div class="pl-12 text-green-400">'RxJS'<span class="text-ghost">,</span></div>
                <div class="pl-12 text-green-400">'NgRx'</div>
                <div class="pl-6"><span class="text-amber">]</span><span class="text-ghost">,</span></div>
                <div class="pl-6"><span class="text-light">available</span><span class="text-ghost">:</span> <span class="text-neon">true</span></div>
                <div><span class="text-amber">&#125;</span></div>
                <div class="mt-4 text-ghost">// <span class="text-accent">Ready to build something amazing?</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span class="font-mono text-xs text-ghost">scroll</span>
        <div class="w-px h-12 bg-gradient-to-b from-accent to-transparent"></div>
      </div>
    </section>
  `,
})
export class HeroComponent implements OnInit, OnDestroy {
  roles = ['Senior Angular Developer', 'Team Lead', 'TypeScript Expert', 'RxJS Enthusiast', 'UI Architect'];
  currentRole = '';
  currentRoleIndex = 0;
  private interval: any;

  particles = Array.from({ length: 15 }, () => ({
    size: Math.random() * 6 + 2,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: `${Math.random() * 4 + 4}s`,
    delay: `${Math.random() * 4}s`,
  }));

  stats = [
    { value: '4+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Built' },
    { value: '30%', label: 'Perf. Gains' },
  ];

  ngOnInit() {
    this.typeRole();
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  typeRole() {
    let charIndex = 0;
    let deleting = false;
    const role = () => {
      const full = this.roles[this.currentRoleIndex];
      if (!deleting) {
        this.currentRole = full.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === full.length) {
          deleting = true;
          setTimeout(role, 2000);
          return;
        }
      } else {
        this.currentRole = full.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
        }
      }
      setTimeout(role, deleting ? 50 : 100);
    };
    role();
  }

  scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
