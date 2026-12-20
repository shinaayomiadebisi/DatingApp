import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { User } from '../../_models/user';
import { Member } from '../../_models/member';
import { AccountService } from '../../_services/account.service';
import { MembersService } from '../../_services/members.service';
import { take } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  imports: [],
  selector: 'app-member-edit',
  styleUrl: './member-edit.css',
  templateUrl: './member-edit.html',
})
export class MemberEdit implements OnInit {
  member!: Member;
  user!: User;
  private cdr = inject(ChangeDetectorRef);

  constructor(
    private accountService: AccountService,
    private memberService: MembersService,
    private toastr: ToastrService,
  ) {
    this.accountService.currentUser$.pipe(take(1)).subscribe({
      next: (user) => {
        if (user) this.user = user;
      },
    });
  }

  ngOnInit(): void {
    this.loadMember();
  }

  loadMember() {
    this.memberService.getMember(this.user?.username).subscribe({
      next: (member) => {
        this.member = member;
        this.cdr.markForCheck();
      },
    });
  }

  updateMember() {
    console.log(this.member);
    this.toastr.success('Profile updated successfully');
  }
}
