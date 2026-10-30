import { Component, inject, OnInit, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class AuthComponent implements OnInit {
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);

  authForm!: FormGroup;

  submitAttempt = false;

  // labels & messages
  emailLabel = 'Email';
  emailPlaceholder = 'example@mail.com';
  emailErrors = { required: 'Поле обязательно для заполнения', email: 'Некорректный email' };

  passwordLabel = 'Пароль';
  passwordPlaceholder = 'Введите пароль';
  passwordErrors = { required: 'Поле обязательно для заполнения' };

  ngOnInit(): void {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });

    this.authForm.statusChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.submitAttempt = false;
      });
  }

  get email() {
    return this.authForm.get('email');
  }

  get password() {
    return this.authForm.get('password');
  }

  onSubmit(): void {
    this.submitAttempt = true;

    if (this.authForm.valid) {
      console.log('Form submitted:', this.authForm.value);
      this.authForm.reset();
      this.submitAttempt = false;
    }
  }
}
