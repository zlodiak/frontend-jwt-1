import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface PageExItem {
  id: number;
  title: string;
  description: string;
}

@Component({
  selector: 'app-page-ex',
  imports: [],
  templateUrl: './page-ex.html',
  styleUrl: './page-ex.scss'
})
export class PageExComponent {
  items: PageExItem[] = [];
  loading = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}


}
