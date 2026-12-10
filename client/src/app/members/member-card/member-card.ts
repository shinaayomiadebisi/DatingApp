import { Component, Input, OnInit } from '@angular/core';
import { Member } from '../../_models/member';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-member-card',
  styleUrl: './member-card.css',
  templateUrl: './member-card.html',
})
export class MemberCard implements OnInit {
  @Input() member: Member = {} as Member;

  constructor() {}

  ngOnInit(): void {}
}
