import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ThemesService } from '../../services/themes.service';

@Component({
  selector: 'app-blog',
  imports: [ReactiveFormsModule],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class BlogComponent {
  themeService = inject(ThemesService);

  inputThemeControl = new FormControl('');
  theme = toSignal(this.inputThemeControl.valueChanges, { initialValue: '' });

  createTheme() {
    const themeName = this.theme()?.trim();
    if(!themeName) return;
    console.log('create theme', themeName);
    this.themeService.setTheme(themeName).subscribe((resp) => {
      console.log('created', resp);
    })
  }
}
