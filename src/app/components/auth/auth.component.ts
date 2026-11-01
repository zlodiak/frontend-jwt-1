import { Component, inject, OnInit, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class AuthComponent implements OnInit {
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private http = inject(HttpClient);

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
      this.http.get('http://localhost:3000/auth').subscribe({
        next: (response) => {
          console.log('Auth response:', response);
        },
        error: (error) => {
          console.error('Auth error:', error);
        },
        complete: () => {
          this.authForm.reset();
          this.submitAttempt = false;
        }
      });
    }
  }

  stopIntervals(): void {
    this.http.get('http://localhost:3000/auth/stop').subscribe({
      next: (response) => {
        console.log('Stop response:', response);
      },
      error: (error) => {
        console.error('Stop error:', error);
      }
    });
  }
}
