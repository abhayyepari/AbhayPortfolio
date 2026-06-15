import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="py-32 relative bg-surface/20">
      <div class="max-w-7xl mx-auto px-6">
        <div class="reveal flex items-center gap-4 mb-16">
          <span class="font-mono text-accent text-sm">02.</span>
          <h2 class="font-display text-4xl font-bold text-light">Technical Skills</h2>
          <div class="flex-1 h-px bg-gradient-to-r from-accent/40 to-transparent"></div>
        </div>

        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Skill bars -->
          <div class="reveal space-y-6">
            <h3 class="font-display text-xl font-semibold text-light mb-8">Proficiency</h3>
            <div *ngFor="let skill of skillBars" class="space-y-2">
              <div class="flex justify-between items-center">
                <div class="flex items-center gap-2">
                  <span class="text-accent">▹</span>
                  <span class="font-medium text-light">{{ skill.name }}</span>
                </div>
                <span class="font-mono text-sm text-ghost">{{ skill.level }}%</span>
              </div>
              <div class="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-1000 ease-out"
                  [style.width]="skill.level + '%'"
                  [style.background]="skill.color">
                </div>
              </div>
            </div>
          </div>

          <!-- Tech categories -->
          <div class="space-y-8">
            <div *ngFor="let cat of categories; let i = index"
              class="reveal p-6 bg-ink/50 neon-border rounded-xl hover:bg-ink/80 transition-all duration-300 group"
              [style.animationDelay]="i * 0.1 + 's'">
              <div class="flex items-center gap-3 mb-4">
                <span class="text-2xl">{{ cat.icon }}</span>
                <h4 class="font-display font-semibold text-light">{{ cat.name }}</h4>
              </div>
              <div class="flex flex-wrap gap-2">
                <span *ngFor="let tech of cat.techs"
                  class="px-3 py-1 bg-accent/5 border border-accent/10 text-ghost font-mono text-xs rounded-full
                    hover:border-accent/40 hover:text-accent transition-all duration-300 cursor-default">
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  skillBars = [
    { name: 'Angular 16/17', level: 95, color: 'linear-gradient(90deg, #6c63ff, #a78bfa)' },
    { name: 'TypeScript', level: 92, color: 'linear-gradient(90deg, #3178c6, #60a5fa)' },
    { name: 'RxJS', level: 88, color: 'linear-gradient(90deg, #b7178c, #f06292)' },
    { name: 'NgRx', level: 82, color: 'linear-gradient(90deg, #6c63ff, #00f5d4)' },
    { name: 'HTML5 / CSS3', level: 90, color: 'linear-gradient(90deg, #e44d26, #ffb703)' },
    { name: 'Node.js / REST APIs', level: 75, color: 'linear-gradient(90deg, #417e38, #68d391)' },
  ];

  categories = [
    {
      icon: '⚡',
      name: 'Frontend',
      techs: ['Angular 16/17', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      icon: '🔄',
      name: 'Angular Expertise',
      techs: ['Reactive Forms', 'Lazy Loading', 'RxJS', 'NgRx', 'Component Lifecycle', 'Routing'],
    },
    {
      icon: '🛠️',
      name: 'Backend & Tools',
      techs: ['Node.js', 'Express.js', 'REST APIs', 'Docker', 'Git', 'Postman', 'MinIO'],
    },
    {
      icon: '🗄️',
      name: 'Databases',
      techs: ['MongoDB', 'MySQL', 'Redis'],
    },
  ];
}
