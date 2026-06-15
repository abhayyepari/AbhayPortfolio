import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="py-32 relative">
      <div class="max-w-5xl mx-auto px-6">
        <div class="reveal flex items-center gap-4 mb-16">
          <span class="font-mono text-accent text-sm">05.</span>
          <h2 class="font-display text-4xl font-bold text-light">Get In Touch</h2>
          <div class="flex-1 h-px bg-gradient-to-r from-accent/40 to-transparent"></div>
        </div>

        <div class="grid lg:grid-cols-2 gap-16">
          <!-- Contact info -->
          <div class="reveal space-y-8">
            <p class="text-ghost text-lg leading-relaxed">
              I'm currently open to new opportunities and collaborations. Whether you have a project
              in mind, a question, or just want to say hi — my inbox is always open!
            </p>

            <div class="space-y-4">
              <a *ngFor="let info of contactInfo"
                [href]="info.href"
                [target]="info.external ? '_blank' : '_self'"
                class="flex items-center gap-4 p-4 neon-border rounded-xl bg-ink/30 hover:bg-ink/60 transition-all duration-300 hover:scale-105 group">
                <div class="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                  <span class="text-xl">{{ info.icon }}</span>
                </div>
                <div>
                  <div class="font-mono text-xs text-ghost">{{ info.label }}</div>
                  <div class="text-light font-medium mt-0.5">{{ info.value }}</div>
                </div>
                <svg class="w-4 h-4 text-ghost ml-auto group-hover:text-accent transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Contact form -->
          <div class="reveal">
            <div class="p-8 neon-border rounded-2xl bg-ink/50 backdrop-blur-sm">
              <div class="space-y-5">
                <div>
                  <label class="font-mono text-xs text-ghost block mb-2">Name</label>
                  <input
                    [(ngModel)]="form.name"
                    type="text"
                    placeholder="Your name"
                    class="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg text-light placeholder-ghost/40 focus:outline-none focus:border-accent transition-colors duration-300 font-body">
                </div>
                <div>
                  <label class="font-mono text-xs text-ghost block mb-2">Email</label>
                  <input
                    [(ngModel)]="form.email"
                    type="email"
                    placeholder="your@email.com"
                    class="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg text-light placeholder-ghost/40 focus:outline-none focus:border-accent transition-colors duration-300 font-body">
                </div>
                <div>
                  <label class="font-mono text-xs text-ghost block mb-2">Subject</label>
                  <input
                    [(ngModel)]="form.subject"
                    type="text"
                    placeholder="Project Inquiry"
                    class="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg text-light placeholder-ghost/40 focus:outline-none focus:border-accent transition-colors duration-300 font-body">
                </div>
                <div>
                  <label class="font-mono text-xs text-ghost block mb-2">Message</label>
                  <textarea
                    [(ngModel)]="form.message"
                    rows="4"
                    placeholder="Tell me about your project..."
                    class="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg text-light placeholder-ghost/40 focus:outline-none focus:border-accent transition-colors duration-300 font-body resize-none">
                  </textarea>
                </div>

                <button
                  (click)="sendEmail()"
                  class="w-full py-4 bg-accent text-white font-display font-semibold rounded-lg hover:bg-accent/80 transition-all duration-300 hover:shadow-lg hover:shadow-accent/30 flex items-center justify-center gap-2">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                  </svg>
                  Send Message
                </button>

                <p *ngIf="sent" class="text-neon text-center font-mono text-sm animate-fade-in">
                  ✓ Message sent! I'll get back to you soon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  form = { name: '', email: '', subject: '', message: '' };
  sent = false;

  contactInfo = [
    { icon: '📧', label: 'Email', value: 'abhayvyapari1998@gmail.com', href: 'mailto:abhayvyapari1998@gmail.com', external: false },
    { icon: '📞', label: 'Phone', value: '+91 8806111315', href: 'tel:+918806111315', external: false },
    { icon: '💼', label: 'LinkedIn', value: 'abhay-yepari', href: 'https://www.linkedin.com/in/abhay-yepari-647204223/', external: true },
    { icon: '📍', label: 'Location', value: 'Nagpur, India', href: '#', external: false },
  ];

  sendEmail() {
    if (this.form.name && this.form.email && this.form.message) {
      const mailto = `mailto:abhayvyapari1998@gmail.com?subject=${encodeURIComponent(this.form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`From: ${this.form.name}\nEmail: ${this.form.email}\n\n${this.form.message}`)}`;
      window.location.href = mailto;
      this.sent = true;
      setTimeout(() => (this.sent = false), 5000);
    }
  }
}
