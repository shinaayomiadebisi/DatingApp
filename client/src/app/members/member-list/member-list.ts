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

@Component({
  selector: 'app-member-list',
  imports: [MemberCard],
  templateUrl: './member-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './member-list.css',
})
export class MemberList implements OnInit {
  members: Member[] = [];
  private cdr = inject(ChangeDetectorRef);

  constructor(private memberService: MembersService) {}

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers() {
    this.memberService.getMembers().subscribe({
      next: (members) => {
        this.members = members;
        this.cdr.markForCheck();
      },
      error: (err) => console.error(err),
    });
  }
}
