import { RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../cards/cards';
import { Observable } from 'rxjs';
import { CharacterService } from '../../services';

@Component({
  selector: 'app-all',
  standalone: true,
  imports: [CommonModule, RouterModule, CardComponent],
  templateUrl: './all.html',
  styleUrls: ['./all.css'],
})
export class AllComponent implements OnInit {
  characters$!: Observable<any[]>;

  constructor(private characterService: CharacterService) {}

  ngOnInit() {
    this.characters$ = this.characterService.getCharacters();
  }
}