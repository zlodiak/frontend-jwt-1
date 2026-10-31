import { Component, inject, model, computed, OnInit, ChangeDetectorRef } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule, JsonPipe, NgFor } from '@angular/common';
import { ThemesService } from '../../services/themes.service';
import { map, switchMap } from 'rxjs/operators';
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
export class BlogComponent implements OnInit {
  themeService = inject(ThemesService);
  messagesService = inject(MessagesService);
  cdr = inject(ChangeDetectorRef);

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

  themes = toSignal(this.themeService.getThemes(), { initialValue: [] });

  messagesByTheme = toSignal(
    this.themeService.getEnabledThemes().pipe(
      map((themes: any) => themes.map((t: any) => t._id)),
      switchMap((themeIds: string[]) => this.messagesService.getMessagesForAllThemes(themeIds))
    ),
    { initialValue: {} as Record<string, any[]> }
  );

  ngOnInit() {
    this.themeService.loadThemes();
  }

  createMessage() {
    const message = this.message()?.trim();
    if (!message) return;

    this.messagesService.createMessage(this.selectedThemeId(), message).subscribe(() => {
      this.themeService.loadThemes();
      this.inputMessageControl.setValue('');
      this.cdr.detectChanges();      
    });
  }

  createTheme() {
    const themeName = this.theme()?.trim();
    if (!themeName) return;
    this.themeService.setTheme(themeName).subscribe(() => {
      this.themeService.loadThemes();
      this.inputThemeControl.setValue('');
      this.cdr.detectChanges();
    });
  }

  getThemeMessages(themeId: string) {
    return this.messagesService.getMessagesOfTheme(themeId);
  }
}
