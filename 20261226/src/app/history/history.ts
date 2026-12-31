import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-history',
  styleUrl: './history.scss',
  templateUrl: './history.html',
})
export class History {
  @Input() results: string[] = [];
}
