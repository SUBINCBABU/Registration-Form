import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
  standalone: true
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(5)]],
      lastName: ['', [Validators.maxLength(10)]],
      age: ['', [Validators.required, Validators.min(17), Validators.max(20)]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['Male', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      agreeTerms: [false, Validators.requiredTrue]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    
    if (!password || !confirmPassword) {
      return null;
    }
    
    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  }

  get f() {
    return this.registerForm.controls;
  }

  getErrorMessage(fieldName: string): string {
    const control = this.registerForm.get(fieldName);
    
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    switch (fieldName) {
      case 'firstName':
        if (control.errors['required']) return 'First name is required';
        if (control.errors['minlength'] || control.errors['maxlength']) 
          return 'First name must be exactly 5 characters';
        break;
      case 'lastName':
        if (control.errors['maxlength']) return 'Last name cannot exceed 10 characters';
        break;
      case 'age':
        if (control.errors['required']) return 'Age is required';
        if (control.errors['min'] || control.errors['max']) 
          return 'Age must be between 17 and 20';
        break;
      case 'email':
        if (control.errors['required']) return 'Email is required';
        if (control.errors['email']) return 'Please enter a valid email';
        break;
      case 'gender':
        if (control.errors['required']) return 'Gender is required';
        break;
      case 'password':
        if (control.errors['required']) return 'Password is required';
        if (control.errors['minlength']) return 'Password must be at least 6 characters';
        break;
      case 'confirmPassword':
        if (control.errors['required']) return 'Please confirm your password';
        if (this.registerForm.errors?.['passwordMismatch']) 
          return 'Passwords do not match';
        break;
      case 'agreeTerms':
        if (control.errors['required']) return 'You must agree to terms and conditions';
        break;
    }
    return '';
  }

  onSubmit(): void {
    this.submitted = true;
    
    if (this.registerForm.valid) {
      console.log('Form Submitted!', this.registerForm.value);
      alert('Registration successful!');
      // Handle form submission here
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
    }
  }
}