import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Header -->
    <header class="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-dark/5 shadow-sm transition-all duration-300">
      <div class="container mx-auto px-6 py-4 flex justify-between items-center">
        <div class="flex items-center gap-4 group cursor-pointer">
          <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg group-hover:rotate-12 transition-transform border-4 border-white">B</div>
          <div>
            <h1 class="font-bold text-xl leading-none text-primary tracking-tight">IST BOLÍVAR</h1>
            <p class="text-[9px] uppercase tracking-[0.2em] text-dark/60 font-bold">Liderazgo Tecnológico</p>
          </div>
        </div>
        
        <nav class="hidden lg:flex items-center gap-10 font-semibold text-dark/80 tracking-wide text-sm uppercase">
          <a href="#inicio" class="hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all">Inicio</a>
          <a href="#nosotros" class="hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all">Nosotros</a>
          <a href="#carreras" class="hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all">Carreras</a>
          <a href="#beneficios" class="hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all">Beneficios</a>
          <a href="#contacto" class="btn-primary !py-2.5 !px-8 text-xs shadow-primary/20">Postular ahora</a>
        </nav>

        <button class="lg:hidden text-dark text-3xl" (click)="toggleMenu()">
          <span class="material-icons">menu</span>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div *ngIf="isMenuOpen()" class="lg:hidden bg-white border-t p-8 flex flex-col gap-6 shadow-2xl animate-fade-in-up">
        <a href="#inicio" (click)="isMenuOpen.set(false)" class="text-xl font-bold text-dark">Inicio</a>
        <a href="#nosotros" (click)="isMenuOpen.set(false)" class="text-xl font-bold text-dark">Nosotros</a>
        <a href="#carreras" (click)="isMenuOpen.set(false)" class="text-xl font-bold text-dark">Carreras</a>
        <a href="#beneficios" (click)="isMenuOpen.set(false)" class="text-xl font-bold text-dark">Beneficios</a>
        <a href="#contacto" (click)="isMenuOpen.set(false)" class="btn-primary text-center py-4">Postular ahora</a>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section id="inicio" class="relative min-h-screen flex items-center pt-24 overflow-hidden bg-dark">
        <!-- Background with zoom and overlay -->
        <div class="absolute inset-0 z-0 overflow-hidden">
          <img src="assets/hero.png" alt="Campus Bolívar" class="w-full h-full object-cover animate-slow-zoom opacity-60">
          <div class="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-dark/80 via-transparent to-transparent"></div>
        </div>

        <div class="container mx-auto px-6 relative z-10 pb-48 md:pb-64">
          <div class="max-w-4xl animate-fade-in-up">
            <span class="inline-flex items-center gap-2 bg-white text-primary border border-primary/20 px-6 py-2 rounded-full text-xs font-black mb-8 shadow-xl">
              <span class="w-2 h-2 bg-primary rounded-full animate-ping"></span>
              INSCRIPCIONES ABIERTAS 2026
            </span>
            <h1 class="text-6xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tighter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
              Forma tu futuro en el <br>
              <span class="text-primary italic">Instituto Bolívar</span>
            </h1>
            <p class="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl font-medium drop-shadow-md">
              Líderes en formación técnica y tecnológica con <span class="text-secondary font-bold decoration-secondary/50 underline underline-offset-4">excelencia académica</span> en Ambato. Educación adaptada a la industria global.
            </p>
            <div class="flex flex-col sm:flex-row gap-6 mb-20">
              <a href="#contacto" class="btn-primary !py-4 !px-12 text-lg shadow-2xl shadow-primary/40">Solicitar información</a>
              <a href="#carreras" class="px-12 py-4 rounded-full border-2 border-white/60 text-white font-bold hover:bg-white hover:text-dark hover:border-white transition-all duration-300 text-lg text-center backdrop-blur-sm">Nuestras Carreras</a>
            </div>
          </div>
        </div>

        <!-- Floating Stats - Positioned to avoid overlap -->
        <div class="absolute bottom-12 left-0 w-full px-6 hidden md:block">
          <div class="container mx-auto max-w-6xl">
            <div class="glass-card flex justify-between items-center py-10 px-12 gap-4 !bg-white/95 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-white">
              <div class="flex flex-col items-center flex-1 border-r border-dark/10 last:border-0">
                <span class="material-icons text-primary mb-2 scale-125">history_edu</span>
                <p class="text-4xl font-black text-dark tracking-tighter">150+</p>
                <p class="text-[10px] uppercase tracking-widest text-dark/60 font-black">Años de Historia</p>
              </div>
              <div class="flex flex-col items-center flex-1 border-r border-dark/10 last:border-0">
                <span class="material-icons text-primary mb-2 scale-125">groups_3</span>
                <p class="text-4xl font-black text-dark tracking-tighter">3000+</p>
                <p class="text-[10px] uppercase tracking-widest text-dark/60 font-black">Estudiantes</p>
              </div>
              <div class="flex flex-col items-center flex-1 border-r border-dark/10 last:border-0">
                <span class="material-icons text-primary mb-2 scale-125">bolt</span>
                <p class="text-4xl font-black text-dark tracking-tighter">100%</p>
                <p class="text-[10px] uppercase tracking-widest text-dark/60 font-black">Prácticas Reales</p>
              </div>
              <div class="flex flex-col items-center flex-1 border-r border-dark/10 last:border-0">
                <span class="material-icons text-primary mb-2 scale-125">stars</span>
                <p class="text-4xl font-black text-dark tracking-tighter">5</p>
                <p class="text-[10px] uppercase tracking-widest text-dark/60 font-black">Carreras de Éxito</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Sobre nosotros -->
      <section id="nosotros" class="py-24 bg-white">
        <div class="container mx-auto px-6">
          <div class="flex flex-col lg:flex-row gap-16 items-center">
            <div class="lg:w-1/2 relative">
              <div class="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <img src="assets/campus.png" alt="Sobre el Instituto" class="w-full h-auto">
              </div>
              <div class="absolute -bottom-6 -right-6 w-full h-full bg-primary/10 -z-10 rounded-2xl -rotate-2"></div>
            </div>
            <div class="lg:w-1/2">
              <h2 class="text-4xl font-bold text-dark mb-6">Nuestra Institución</h2>
              <p class="text-lg text-dark/70 mb-6 leading-relaxed">
                El Instituto Superior Tecnológico Bolívar es un referente de la educación en el Ecuador. Con una trayectoria centenaria, hemos evolucionado para ofrecer programas de nivel tecnológico que responden a las necesidades reales del mercado laboral.
              </p>
              <div class="space-y-6 mb-10">
                <div class="flex gap-4">
                  <div class="w-12 h-12 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <span class="material-icons">school</span>
                  </div>
                  <div>
                    <h4 class="font-bold text-lg mb-1">Misión</h4>
                    <p class="text-dark/60">Formar profesionales íntegros, con sólidos conocimientos científicos y tecnológicos.</p>
                  </div>
                </div>
                <div class="flex gap-4">
                  <div class="w-12 h-12 shrink-0 bg-secondary/20 rounded-lg flex items-center justify-center text-primary">
                    <span class="material-icons">verified</span>
                  </div>
                  <div>
                    <h4 class="font-bold text-lg mb-1">Valores</h4>
                    <p class="text-dark/60">Responsabilidad, ética profesional, innovación y compromiso social.</p>
                  </div>
                </div>
              </div>
              <a href="https://wa.me/593987654321" target="_blank" class="btn-primary">Hablar con un asesor</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Carreras -->
      <section id="carreras" class="py-24 bg-light">
        <div class="container mx-auto px-6 text-center">
          <h2 class="section-title">Nuestras Carreras</h2>
          <p class="text-dark/60 max-w-2xl mx-auto mb-16 text-lg">
            Programas diseñados para que salgas al mundo laboral con las herramientas necesarias para triunfar.
          </p>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div *ngFor="let carrera of carreras" class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-dark/5">
              <div class="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 mx-auto group-hover:bg-primary group-hover:text-white transition-colors">
                <span class="material-icons text-3xl">{{ carrera.icon }}</span>
              </div>
              <h3 class="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{{ carrera.nombre }}</h3>
              <p class="text-dark/60 leading-relaxed mb-6">{{ carrera.descripcion }}</p>
              <div class="flex items-center justify-center gap-2 text-primary font-bold cursor-pointer hover:gap-4 transition-all">
                Ver malla curricular <span class="material-icons">arrow_forward</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Beneficios -->
      <section id="beneficios" class="py-24 bg-dark text-white relative overflow-hidden">
        <div class="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
        
        <div class="container mx-auto px-6 relative z-10">
          <h2 class="section-title !text-white">¿Por qué elegir el Bolívar?</h2>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div *ngFor="let beneficio of beneficios" class="text-center p-6 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                <span class="material-icons text-3xl">{{ beneficio.icon }}</span>
              </div>
              <h4 class="text-xl font-bold mb-3">{{ beneficio.titulo }}</h4>
              <p class="text-white/60 text-sm leading-relaxed">{{ beneficio.texto }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Galeria -->
      <section id="galeria" class="py-24 bg-white">
        <div class="container mx-auto px-6 text-center">
          <h2 class="section-title">Vida Estudiantil</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="row-span-2 col-span-2 rounded-2xl overflow-hidden shadow-lg group">
              <img src="assets/lab.png" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Lab">
            </div>
            <div class="rounded-2xl overflow-hidden shadow-lg h-48 md:h-64 group">
              <img src="assets/campus.png" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Campus">
            </div>
            <div class="rounded-2xl overflow-hidden shadow-lg h-48 md:h-64 group">
              <img src="assets/hero.png" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Hero">
            </div>
            <div class="col-span-2 rounded-2xl overflow-hidden shadow-lg h-48 md:h-64 group">
              <img src="assets/lab.png" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Lab 2">
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonios -->
      <section class="py-24 bg-light">
        <div class="container mx-auto px-6">
          <h2 class="section-title">Lo que dicen nuestros estudiantes</h2>
          <div class="grid md:grid-cols-3 gap-8">
            <div *ngFor="let test of testimonios" class="bg-white p-10 rounded-3xl shadow-xl relative mt-8">
              <div class="absolute -top-10 left-10 w-20 h-20 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                <img [src]="test.avatar" alt="Avatar" class="w-full h-full object-cover">
              </div>
              <div class="pt-8">
                <div class="flex text-secondary mb-4">
                  <span class="material-icons" *ngFor="let i of [1,2,3,4,5]">star</span>
                </div>
                <p class="text-dark/70 italic mb-6">"{{ test.comentario }}"</p>
                <p class="font-bold text-dark">{{ test.nombre }}</p>
                <p class="text-sm text-primary font-medium">{{ test.carrera }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Formulario de contacto -->
      <section id="contacto" class="py-24 bg-white relative overflow-hidden">
        <div class="container mx-auto px-6">
          <div class="max-w-6xl mx-auto bg-dark rounded-[40px] overflow-hidden flex flex-col lg:flex-row shadow-3xl">
            <div class="lg:w-1/2 p-12 lg:p-20 text-white relative overflow-hidden">
              <div class="absolute top-0 left-0 w-full h-full bg-primary/20 -z-10"></div>
              <h2 class="text-4xl font-bold mb-6">Empieza hoy tu camino al éxito</h2>
              <p class="text-white/70 mb-10 text-lg">Déjanos tus datos y un asesor se pondrá en contacto contigo para explicarte todo sobre el proceso de admisión.</p>
              
              <div class="space-y-8">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-primary">
                    <span class="material-icons">location_on</span>
                  </div>
                  <p class="text-white/80">Quisapincha y Guayaquil, Ambato - Ecuador</p>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-primary">
                    <span class="material-icons">phone</span>
                  </div>
                  <p class="text-white/80">+593 (03) 282-1234</p>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-primary">
                    <span class="material-icons">mail</span>
                  </div>
                  <p class="text-white/80">info&#64;bolivar.edu.ec</p>
                </div>
              </div>
            </div>

            <div class="lg:w-1/2 bg-white p-12 lg:p-20">
              <form class="space-y-6" (ngSubmit)="enviarFormulario()">
                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-bold text-dark/60 mb-2 uppercase tracking-wider">Nombre Completo</label>
                    <input type="text" name="nombre" [(ngModel)]="formData.nombre" class="w-full bg-light border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Ej. Juan Pérez">
                  </div>
                  <div>
                    <label class="block text-sm font-bold text-dark/60 mb-2 uppercase tracking-wider">Teléfono / WhatsApp</label>
                    <input type="tel" name="telefono" [(ngModel)]="formData.telefono" class="w-full bg-light border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Ej. 0987654321">
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-bold text-dark/60 mb-2 uppercase tracking-wider">Correo Electrónico</label>
                  <input type="email" name="email" [(ngModel)]="formData.email" class="w-full bg-light border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="juan@correo.com">
                </div>
                <div>
                  <label class="block text-sm font-bold text-dark/60 mb-2 uppercase tracking-wider">Carrera de Interés</label>
                  <select name="carrera" [(ngModel)]="formData.carrera" class="w-full bg-light border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary transition-all outline-none appearance-none">
                    <option value="" disabled selected>Selecciona una opción</option>
                    <option *ngFor="let c of carreras" [value]="c.nombre">{{ c.nombre }}</option>
                  </select>
                </div>
                <button type="submit" class="w-full btn-primary !py-5 text-lg flex items-center justify-center gap-2 shadow-2xl shadow-primary/40">
                  Enviar solicitud <span class="material-icons">send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-dark pt-20 pb-10 text-white/60">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-4 gap-12 mb-16">
          <div class="col-span-2">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-2xl">B</div>
              <h2 class="text-white text-2xl font-bold tracking-tight">IST Bolívar</h2>
            </div>
            <p class="max-w-md text-lg leading-relaxed mb-8">
              Excelencia educativa que trasciende generaciones. El Instituto de Ambato que forma a los líderes tecnológicos del futuro.
            </p>
            <div class="flex gap-4">
              <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <i class="fab fa-facebook-f"></i>
              </a>
              <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <i class="fab fa-instagram"></i>
              </a>
              <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <i class="fab fa-youtube"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 class="text-white font-bold mb-6 text-lg">Nuestra Oferta</h4>
            <ul class="space-y-4">
              <li *ngFor="let c of carreras"><a href="#carreras" class="hover:text-white transition-colors">{{ c.nombre }}</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-bold mb-6 text-lg">Institucional</h4>
            <ul class="space-y-4">
              <li><a href="#nosotros" class="hover:text-white transition-colors">Nosotros</a></li>
              <li><a href="#inicio" class="hover:text-white transition-colors">Himno</a></li>
              <li><a href="#beneficios" class="hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#contacto" class="hover:text-white transition-colors">Admisiones</a></li>
            </ul>
          </div>
        </div>
        <div class="pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4 text-sm">
          <p>© 2026 Instituto Superior Tecnológico Bolívar. Todos los derechos reservados.</p>
          <div class="flex gap-6">
            <a href="#" class="hover:text-white transition-colors">Privacidad</a>
            <a href="#" class="hover:text-white transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- WhatsApp Floating Button -->
    <a href="https://wa.me/593987654321?text=Hola,%20deseo%20información%20sobre%20las%20carreras" target="_blank" class="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.5)] z-[100] hover:scale-110 transition-transform duration-300">
      <i class="fab fa-whatsapp text-4xl"></i>
    </a>

    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  `,
  styles: [`
    @keyframes fade-in-up {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
      animation: fade-in-up 1s ease-out forwards;
    }
  `]
})
export class App {
  protected readonly isMenuOpen = signal(false);
  
  protected readonly formData = {
    nombre: '',
    telefono: '',
    email: '',
    carrera: ''
  };

  protected readonly carreras = [
    { 
      nombre: 'Administración Financiera', 
      descripcion: 'Domina el mundo de las finanzas corporativas y gestión de inversiones.',
      icon: 'account_balance' 
    },
    { 
      nombre: 'Contabilidad', 
      descripcion: 'Conviértete en un experto en auditoría, tributación y control financiero empresarial.',
      icon: 'calculate' 
    },
    { 
      nombre: 'Gestión de la TI', 
      descripcion: 'Lidera proyectos tecnológicos, desarrollo de software y transformación digital.',
      icon: 'code' 
    },
    { 
      nombre: 'Marketing', 
      descripcion: 'Crea estrategias de impacto, branding y marketing digital para la nueva era.',
      icon: 'trending_up' 
    },
    { 
      nombre: 'Redes y Telecomunicaciones', 
      descripcion: 'Asegura la conectividad y seguridad de infraestructuras críticas de red.',
      icon: 'router' 
    }
  ];

  protected readonly beneficios = [
    { 
      titulo: 'Educación Superior', 
      texto: 'Títulos de tercer nivel reconocidos por la SENESCYT con validez nacional.',
      icon: 'workspace_premium' 
    },
    { 
      titulo: 'Infraestructura', 
      texto: 'Laboratorios equipados con tecnología de punta y campus histórico icónico.',
      icon: 'apartment' 
    },
    { 
      titulo: 'Docentes Expertos', 
      texto: 'Aprende de profesionales activos en la industria con amplia trayectoria académica.',
      icon: 'groups' 
    },
    { 
      titulo: 'Bolsa de Empleo', 
      texto: 'Convenios directos con empresas líderes de Tungurahua y el país.',
      icon: 'work' 
    }
  ];

  protected readonly testimonios = [
    { 
      nombre: 'Daniela Castro', 
      carrera: 'Desarrollo de Software', 
      comentario: 'El Bolívar me dio las herramientas prácticas que necesitaba para conseguir mi primer empleo en tecnología incluso antes de graduarme.',
      avatar: 'https://i.pravatar.cc/150?u=daniela'
    },
    { 
      nombre: 'Marco Proaño', 
      carrera: 'Administración', 
      comentario: 'La calidad docente es excepcional. No solo aprendes teoría, sino cómo aplicarla a casos reales de empresas locales.',
      avatar: 'https://i.pravatar.cc/150?u=marco'
    },
    { 
      nombre: 'Sofía Vaca', 
      carrera: 'Marketing', 
      comentario: 'Un campus lleno de historia pero con una visión moderna de la educación. El ambiente estudiantil es increíble.',
      avatar: 'https://i.pravatar.cc/150?u=sofia'
    }
  ];

  toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  enviarFormulario() {
    console.log('Formulario enviado:', this.formData);
    alert('¡Gracias por tu interés! Un asesor te contactará pronto.');
    // Aquí se conectaría con Formspree o EmailJS
  }
}
