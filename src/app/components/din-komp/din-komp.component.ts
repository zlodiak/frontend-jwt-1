import { Component, ViewChild, ViewContainerRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DynamicComponent } from '../dynamic-component/dynamic-component';

@Component({
  selector: 'app-din-komp',
  imports: [CommonModule],
  templateUrl: './din-komp.html',
  styleUrl: './din-komp.scss'
})
export class DinKompComponent {

    @ViewChild('dinamic', { read: ViewContainerRef })
    private viewRef: ViewContainerRef | undefined;

  create() {
    this.viewRef?.createComponent(DynamicComponent);
  }

  delete() {

  }

  deleteAll() {
    this.viewRef?.clear();
  }
}
