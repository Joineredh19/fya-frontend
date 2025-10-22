import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CreditService } from '../../services/credit.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-credit-form',
   standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './credit-form.component.html',
  styleUrls: ['./credit-form.component.css']
})
export class CreditFormComponent {
  creditForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private creditService: CreditService,
    private router: Router
  ) {
    this.creditForm = this.fb.group({
      nombreCliente: ['', [Validators.required, Validators.minLength(3)]],
      cedula: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      valorCredito: ['', [Validators.required, Validators.min(1)]],
      tasaInteres: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      plazoMeses: ['', [Validators.required, Validators.min(1)]],
      nombreComercial: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  onSubmit(): void {
    if (this.creditForm.valid) {
      this.isSubmitting = true;
      this.successMessage = '';
      this.errorMessage = '';

      this.creditService.createCredit(this.creditForm.value).subscribe({
        next: (response) => {
          this.successMessage = response.message;
          this.creditForm.reset();
          this.isSubmitting = false;

          setTimeout(() => {
            this.router.navigate(['/credits']);
          }, 2000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Error al registrar el crédito';
          this.isSubmitting = false;
        }
      });
    } else {
      Object.keys(this.creditForm.controls).forEach(key => {
        this.creditForm.get(key)?.markAsTouched();
      });
    }
  }

  get f() {
    return this.creditForm.controls;
  }
}
