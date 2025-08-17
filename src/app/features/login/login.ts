import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../../core/auth/auth';
import { User } from '../../shared/services/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  //  services
  private readonly authService = inject(Auth);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly userService = inject(User);

  // Signals
  readonly showToast = signal(false);
  readonly toastMessage = signal('');
  readonly loading = signal(false);

  // Form
  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern('(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{6,}'),
      ],
    ],
  });


  // Lifecycle
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['message'] === 'logout_success') {
        this.showToastMessage('Sesión cerrada correctamente.');
      }
      if (params['error'] === 'invalid_credentials') {
        this.showToastMessage('Credenciales inválidas. Intenta nuevamente.');
      }
    });
  }

  // Getters
  get email() {
    return this.form.get('email');
  }

  get password() {
    return this.form.get('password');
  }

  // Actions
  login(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true)
    const {email,password} = this.form.value;
    this.authService.login(email ?? '',password ?? '').subscribe({
      next: user => {
        this.userService.currentUser.set({...user,loggedIn:true});
        this.router.navigate(['/me']);
      },
      error:()=>{
        this.loading.set(false);
        this.toastMessage.set('Credenciales inválidas. Intenta nuevamente.');
        this.showToast.set(true);
      },
      complete:()=> this.loading.set(false),
    });
   
  }
 // this will be a service related with toast


  showToastMessage(message: string): void {
    this.toastMessage.set(message);
    this.showToast.set(true);
  }
  closeToast(): void {
    this.showToast.set(false);
    this.router.navigate([], {
      queryParams: {},
      replaceUrl: true,
    });
  }
}
