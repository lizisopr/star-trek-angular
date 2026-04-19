import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../../character.model';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrls: ['./cards.css']
})
export class CardComponent {

 @Input() character!: Character; 

}
