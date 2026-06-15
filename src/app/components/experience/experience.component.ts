import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="py-32 relative">
      <div class="max-w-7xl mx-auto px-6">
        <div class="reveal flex items-center gap-4 mb-16">
          <span class="font-mono text-accent text-sm">03.</span>
          <h2 class="font-display text-4xl font-bold text-light">Experience</h2>
          <div class="flex-1 h-px bg-gradient-to-r from-accent/40 to-transparent"></div>
        </div>

        <div class="relative">
          <!-- Timeline line -->
          <div class="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-neon to-transparent hidden md:block"></div>

          <div class="space-y-12">
            <div *ngFor="let exp of experiences; let i = index"
              class="reveal md:pl-24 relative"
              [style.animationDelay]="i * 0.2 + 's'">

              <!-- Timeline dot -->
              <div class="absolute left-5 top-6 w-6 h-6 rounded-full bg-accent border-4 border-void hidden md:flex items-center justify-center">
                <div class="w-2 h-2 rounded-full bg-neon"></div>
              </div>

              <div class="p-8 neon-border rounded-2xl bg-ink/50 hover:bg-ink/80 transition-all duration-500 group hover:shadow-lg hover:shadow-accent/10">
                <div class="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 class="font-display text-2xl font-bold text-light group-hover:text-neon transition-colors duration-300">
                      {{ exp.role }}
                    </h3>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-accent font-medium">{{ exp.company }}</span>
                    </div>
                  </div>
                  <span class="font-mono text-sm text-ghost px-3 py-1 bg-surface/50 rounded-full border border-white/5">
                    {{ exp.period }}
                  </span>
                </div>

                <ul class="space-y-3">
                  <li *ngFor="let point of exp.points" class="flex gap-3 text-ghost">
                    <span class="text-accent mt-0.5 flex-shrink-0">▹</span>
                    <span>{{ point }}</span>
                  </li>
                </ul>

                <div class="flex flex-wrap gap-2 mt-6">
                  <span *ngFor="let tech of exp.techs"
                    class="px-3 py-1 bg-accent/5 text-accent font-mono text-xs rounded-full border border-accent/10">
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Certifications -->
        <div class="reveal mt-20">
          <h3 class="font-display text-2xl font-semibold text-light mb-8">Certifications & Achievements</h3>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div *ngFor="let item of certifications"
              class="p-5 neon-border rounded-xl bg-ink/30 hover:bg-ink/60 transition-all duration-300 hover:scale-105">
              <div class="text-2xl mb-3">{{ item.icon }}</div>
              <div class="font-medium text-light text-sm">{{ item.title }}</div>
              <div class="font-mono text-xs text-ghost mt-1">{{ item.org }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  experiences = [
    {
      role: 'Senior Angular Developer / Team Lead',
      company: 'Figment Global Solutions Pvt. Ltd',
      period: 'Feb 2024 – Present',
      points: [
        'Developed scalable enterprise applications using Angular 17 and TypeScript',
        'Built reusable UI components, reducing development time by 25%',
        'Implemented Reactive Forms, validation, and dynamic form handling',
        'Optimized application performance, reducing load time by 30%',
        'Designed secure authentication using JWT-based session management',
        'Led a team of 5 developers and conducted code reviews',
        'Worked in Agile environment (Sprint planning, backlog grooming)',
      ],
      techs: ['Angular 17', 'TypeScript', 'RxJS', 'NgRx', 'JWT', 'Docker', 'Agile'],
    },
    {
      role: 'Software Developer',
      company: 'Algoware Techwork',
      period: 'Oct 2021 – Feb 2024',
      points: [
        'Developed applications using DronaHQ (low-code platform) for rapid solution delivery',
        'Built dynamic workflows, forms, and dashboards based on business requirements',
        'Integrated APIs and handled data mapping for end-to-end feature implementation',
        'Worked on UI customization using HTML, CSS, and JavaScript',
        'Collaborated with teams for deployment, testing, and production support',
        'Gained strong experience in client requirement analysis and solution design',
      ],
      techs: ['DronaHQ', 'Angular', 'HTML', 'CSS', 'JavaScript', 'REST APIs'],
    },
  ];

  certifications = [
    { icon: '🏆', title: 'MERN Stack Development', org: 'Web Gurukul, 2023' },
    { icon: '🎨', title: 'UI Development', org: 'Naresh IT, 2019' },
    { icon: '🔭', title: 'Visionary Award', org: 'Technological Innovation' },
    { icon: '🧠', title: 'Best Analytical Mind', org: 'Problem Solving & Optimization' },
  ];
}
