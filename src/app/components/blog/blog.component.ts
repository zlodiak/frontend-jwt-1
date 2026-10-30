import { Component, inject, model, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule, JsonPipe, NgFor } from '@angular/common';
import { ThemesService } from '../../services/themes.service';
import { map } from 'rxjs/operators';
import { MessagesService } from '../../services/messages.service';

interface Theme {
  _id: string;
  theme: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

@Component({
  selector: 'app-blog',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class BlogComponent {
  themeService = inject(ThemesService);
  messagesService = inject(MessagesService);

  inputThemeControl = new FormControl('');
  inputMessageControl = new FormControl('');

  theme = toSignal(this.inputThemeControl.valueChanges, { initialValue: '' });
  message = toSignal(this.inputMessageControl.valueChanges, { initialValue: '' });

  selectedThemeId = model('');

  canCreateMessage = computed(() => {
    const message = this.message()?.trim();
    const themeId = this.selectedThemeId();
    return message && themeId;
  });

  themes = toSignal(this.themeService.getAllThemes().pipe(
    map((resp: any) => resp)
  ), { initialValue: [] });

  createMessage() {
    const message = this.message()?.trim();
    if (!message) return;

    this.messagesService.createMessage(this.selectedThemeId(), message).subscribe(() => {
      this.themeService.getAllThemes();
    });
  }

  createTheme() {
    const themeName = this.theme()?.trim();
    if (!themeName) return;
    this.themeService.setTheme(themeName).subscribe(() => {
      this.themeService.getAllThemes();
    });
  }
}
