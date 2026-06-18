import { Component, inject } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { ProductStatsViewModel } from '../../core/models/api.models';
import { Observable } from 'rxjs/internal/Observable';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-statistics',
  imports: [CommonModule, MatCardModule, MatChipsModule, MatProgressSpinnerModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.scss',
})
export class Statistics {
  private readonly apiService = inject(ApiService);

  stats$: Observable<ProductStatsViewModel> = this.apiService.getStats();

}
