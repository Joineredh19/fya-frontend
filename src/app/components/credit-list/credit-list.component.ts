import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CreditService } from '../../services/credit.service';
import { Credit } from '../../models/credit';

@Component({
  selector: 'app-credit-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './credit-list.component.html',
  styleUrls: ['./credit-list.component.css']
})
export class CreditListComponent implements OnInit {
  credits: Credit[] = [];
  filteredCredits: Credit[] = [];
  isLoading = false;


  searchCliente = '';
  searchCedula = '';
  searchComercial = '';
  sortBy = '';

  constructor(private creditService: CreditService) {}

  ngOnInit(): void {
    this.loadCredits();
  }

  loadCredits(): void {
    this.isLoading = true;
    this.creditService.getAllCredits().subscribe({
      next: (data) => {
        this.credits = data;
        this.filteredCredits = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar créditos:', error);
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    const filters: any = {};

    if (this.searchCliente) filters.nombreCliente = this.searchCliente;
    if (this.searchCedula) filters.cedula = this.searchCedula;
    if (this.searchComercial) filters.nombreComercial = this.searchComercial;
    if (this.sortBy) filters.sortBy = this.sortBy;

    this.isLoading = true;
    this.creditService.getAllCredits(filters).subscribe({
      next: (data) => {
        this.filteredCredits = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al filtrar créditos:', error);
        this.isLoading = false;
      }
    });
  }

  clearFilters(): void {
    this.searchCliente = '';
    this.searchCedula = '';
    this.searchComercial = '';
    this.sortBy = '';
    this.loadCredits();
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  }

  formatDate(date: Date | undefined): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
