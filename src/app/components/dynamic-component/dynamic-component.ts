import { Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-dynamic-component',
  imports: [],
  templateUrl: './dynamic-component.html',
  styleUrl: './dynamic-component.scss',
})
export class DynamicComponent implements OnDestroy {

  private largeBuffer: Uint8Array;
  millionElements: any[] | undefined;

  constructor() {
    // ~10 МБ на компонент
    this.largeBuffer = new Uint8Array(10 * 1024 * 1024);
    // Заполняем случайными данными
    for (let i = 0; i < this.largeBuffer.length; i++) {
      this.largeBuffer[i] = Math.random() * 256;
    }
    console.log(`DynamicComponent #${Date.now()} created, buffer: ${this.largeBuffer.length / 1024 / 1024} MB`);

    // Создает массив из 1 000 000 элементов, каждый из которых равен 0
    this.millionElements?.concat(new Array(1000000000).fill(0));

  }

  ngOnDestroy() {
    console.log(`DynamicComponent #${Date.now()} destroyed, freeing buffer`);
    this.largeBuffer = new Uint8Array(0);
  }
}
