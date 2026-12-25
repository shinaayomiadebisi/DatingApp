import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  ChangeDetectorRef,
} from '@angular/core';
import { Member } from '../../_models/member';
import { MembersService } from '../../_services/members.service';
import { MemberCard } from '../member-card/member-card';
import { Observable, of } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-member-list',
  imports: [AsyncPipe, MemberCard],
  templateUrl: './member-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './member-list.css',
})
export class MemberList implements OnInit {
  members$: Observable<Member[]> = of([]);
  private cdr = inject(ChangeDetectorRef);

  constructor(private memberService: MembersService) {}

  ngOnInit(): void {
    this.members$ = this.memberService.getMembers();
    // this.loadMembers();
  }

  // loadMembers() {
  //   this.memberService.getMembers().subscribe({
  //     next: (members) => {
  //       this.members = members;
  //       this.cdr.markForCheck();
  //     },
  //     error: (err) => console.error(err),
  //   });
  // }
}
