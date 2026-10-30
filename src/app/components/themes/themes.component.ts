import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs/operators';
import { ThemesService } from '../../services/themes.service';

interface Theme {
  _id: string;
  theme: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

@Component({
  selector: 'app-themes',
  imports: [CommonModule],
  templateUrl: './themes.html',
  styleUrl: './themes.scss'
})
export class ThemesComponent implements OnInit {
  private themeService = inject(ThemesService);
  private cdr = inject(ChangeDetectorRef);

  themes: Theme[] = [];
  loading = false;

  ngOnInit() {
    this.loading = true;
    this.themeService.getAllThemes().pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    ).subscribe({
      next: (data: any) => {
        this.themes = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error fetching themes:', err);
      }
    });
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  statusLabel(enabled: boolean): string {
    return enabled ? 'Включена' : 'Выключена';
  }

  refreshThemes() {
    this.loading = true;
    this.themeService.getAllThemes().pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    ).subscribe({
      next: (data: any) => {
        this.themes = data;
        this.loading = false;
        this.cdr.markForCheck();        
      },
      error: (err) => {
        console.error('Error fetching themes:', err);
      }
    });
  }
}
