import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { User } from '../../shared/services/user';


@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(User);
  readonly user = signal<any>(null);
  
  

  constructor(){
     this.userService.fetchCurrentUser();
    effect(() => {
      const user = this.userService.currentUser();
      if (user.loggedIn) {
        this.user.set(user);
        this.form.patchValue(user);
      }
  });
    
}

  
  isEditing = false;


  readonly form = this.fb.group({
    fullName: [{ value: '', disabled: true }, [Validators.required, Validators.minLength(3)]],
    email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
    phone: [{ value: '', disabled: true }, [Validators.required, Validators.pattern(/^\+?\d{7,15}$/)]],
    description: [{ value: '', disabled: true }],
    avatarUrl: [{ value: '', disabled: true }],
  });

  get f() {
    return this.form.controls;
  }



  toggleEditing(): void {
    this.isEditing = !this.isEditing;
    this.isEditing ? this.form.enable() : this.form.disable();
  }

  saveUser(): void {
    if (!this.form.valid) return;

    const updatedUser = this.form.value;
    console.log('Datos actualizados:', updatedUser);

    this.isEditing = false;
    this.form.disable();
  }

  submitForm(): void {
    if (this.form.valid) {
      console.log('Formulario enviado:', this.form.value);
    }
  }

  updateAvatar(event: Event): void {
  const input = event.target as HTMLInputElement;
  const file = input?.files?.[0];
  if (!file) return;

  const imageUrl = URL.createObjectURL(file);
  this.form.patchValue({ avatarUrl: imageUrl });
}

}
