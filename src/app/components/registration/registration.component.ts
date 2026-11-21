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
  selector: 'app-registration',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
})
export class RegistrationComponent implements OnInit {
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private http = inject(HttpClient);

  registrationForm!: FormGroup;

  submitAttempt = false;

  // labels & messages
  loginLabel = 'Логин';
  loginPlaceholder = 'Введите логин';
  loginErrors = { required: 'Поле обязательно для заполнения' };

  passwordLabel = 'Пароль';
  passwordPlaceholder = 'Введите пароль';
  passwordErrors = { required: 'Поле обязательно для заполнения' };

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      login: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });

    this.registrationForm.statusChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.submitAttempt = false;
      });
  }

  get login() {
    return this.registrationForm.get('login');
  }

  get password() {
    return this.registrationForm.get('password');
  }

  onSubmit(): void {
    this.submitAttempt = true;

    if (this.registrationForm.valid) {
      this.http.post<{ accessToken: string; refreshToken: string }>(
        'http://localhost:3000/login', 
        this.registrationForm.value
      )
      .subscribe({
        next: (response) => {
          console.log('Registration response:', response);
          localStorage.setItem('accessToken', response.accessToken);
          localStorage.setItem('refreshToken', response.refreshToken);
        },
        error: (error) => {
          console.error('Registration error:', error);
        },
        complete: () => {
          this.registrationForm.reset();
          this.submitAttempt = false;
        }
      });
    }
  }
}
