import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="py-32 relative bg-surface/20">
      <div class="max-w-7xl mx-auto px-6">
        <div class="reveal flex items-center gap-4 mb-16">
          <span class="font-mono text-accent text-sm">04.</span>
          <h2 class="font-display text-4xl font-bold text-light">Projects</h2>
          <div class="flex-1 h-px bg-gradient-to-r from-accent/40 to-transparent"></div>
        </div>

        <!-- Featured projects -->
        <div class="space-y-12 mb-16">
          <div *ngFor="let project of featuredProjects; let i = index"
            class="reveal grid lg:grid-cols-2 gap-8 items-center"
            [class.lg:flex-row-reverse]="i % 2 === 1">

            <!-- Project visual -->
            <div [class.lg:order-2]="i % 2 === 1">
              <div class="relative group">
                <div class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  [style.background]="'radial-gradient(circle at center, ' + project.color + '20, transparent)'">
                </div>
                <div class="relative p-8 neon-border rounded-2xl bg-ink/50 overflow-hidden">
                  <!-- Mock UI -->
                  <div class="flex items-center gap-2 mb-4">
                    <div class="w-3 h-3 rounded-full bg-red-400/60"></div>
                    <div class="w-3 h-3 rounded-full bg-amber/60"></div>
                    <div class="w-3 h-3 rounded-full bg-neon/60"></div>
                    <span class="ml-2 font-mono text-xs text-ghost">{{ project.url }}</span>
                  </div>
                  <div class="space-y-3">
                    <div class="h-3 rounded-full w-3/4 opacity-30" [style.background]="project.color"></div>
                    <div class="h-2 rounded-full w-full bg-white/5"></div>
                    <div class="h-2 rounded-full w-5/6 bg-white/5"></div>
                    <div class="grid grid-cols-3 gap-3 mt-6">
                      <div class="h-20 rounded-lg opacity-20" [style.background]="project.color"></div>
                      <div class="h-20 rounded-lg opacity-10" [style.background]="project.color"></div>
                      <div class="h-20 rounded-lg opacity-15" [style.background]="project.color"></div>
                    </div>
                  </div>
                  <div class="absolute top-4 right-4 text-4xl opacity-20">{{ project.icon }}</div>
                </div>
              </div>
            </div>

            <!-- Project info -->
            <div [class.lg:order-1]="i % 2 === 1" class="space-y-4">
              <div class="font-mono text-sm text-accent">Featured Project</div>
              <h3 class="font-display text-3xl font-bold text-light">{{ project.name }}</h3>
              <p class="text-ghost leading-relaxed">{{ project.description }}</p>

              <ul class="space-y-2">
                <li *ngFor="let feature of project.features" class="flex items-start gap-2 text-ghost text-sm">
                  <span class="text-neon mt-0.5">▹</span>
                  {{ feature }}
                </li>
              </ul>

              <div class="flex flex-wrap gap-2 pt-2">
                <span *ngFor="let tech of project.techs"
                  class="font-mono text-xs text-ghost">{{ tech }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Other projects grid -->
        <div class="reveal">
          <h3 class="font-display text-xl font-semibold text-light mb-8">Other Projects</h3>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div *ngFor="let project of otherProjects; let i = index"
              class="reveal p-6 neon-border rounded-xl bg-ink/30 hover:bg-ink/60 transition-all duration-300 hover:-translate-y-2 group"
              [style.animationDelay]="i * 0.1 + 's'">
              <div class="text-3xl mb-4">{{ project.icon }}</div>
              <h4 class="font-display font-semibold text-light group-hover:text-neon transition-colors duration-300">
                {{ project.name }}
              </h4>
              <p class="text-ghost text-sm mt-2 leading-relaxed">{{ project.description }}</p>
              <div class="flex flex-wrap gap-1 mt-4">
                <span *ngFor="let tech of project.techs"
                  class="font-mono text-xs text-ghost/60">{{ tech }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  featuredProjects = [
    {
      name: 'NoticeCPC',
      url: 'noticecpc.in',
      icon: '🏦',
      color: '#6c63ff',
      description: 'An enterprise-grade Tax Compliance Platform for GST, Income Tax, and reporting, built to handle 100+ concurrent users with optimized performance.',
      features: [
        'Developed enterprise modules for GST, Income Tax, and reporting',
        'Built secure, role-based workflows with JWT authentication',
        'Real-time updates and async handling with RxJS and REST APIs',
        'Containerized and deployed frontend using Docker',
      ],
      techs: ['Angular 17 ·', 'TypeScript ·', 'RxJS ·', 'JWT ·', 'Docker ·', 'REST APIs'],
    },
    {
      name: 'GstCPC',
      url: 'gstcpc.in',
      icon: '📊',
      color: '#00f5d4',
      description: 'A comprehensive GST Reconciliation Platform enabling seamless GST return filing and reconciliation with a streamlined user experience.',
      features: [
        'Developed GST return filing and reconciliation features',
        'Integrated backend services via REST APIs with RxJS streams',
        'Implemented JWT-based authentication for secure sessions',
        'Enhanced UI performance and simplified complex workflows',
      ],
      techs: ['Angular 17 ·', 'TypeScript ·', 'JavaScript ·', 'RxJS ·', 'JWT ·', 'Docker'],
    },
  ];

  otherProjects = [
    { icon: '📱', name: 'REF4ME', description: 'Mobile application with frontend features and improved UI responsiveness.', techs: ['Angular ·', 'TypeScript'] },
    { icon: '🏥', name: 'NephroPlus', description: 'Web application with UI modules and API integration.', techs: ['Angular ·', 'REST APIs'] },
    { icon: '🚗', name: 'TDP', description: 'Technician Dispatch Platform with dynamic components and real-time data updates.', techs: ['Angular ·', 'RxJS'] },
    { icon: '💡', name: 'Bruvity', description: 'Web application with reusable components and optimized performance.', techs: ['Angular ·', 'TypeScript'] },
  ];
}
