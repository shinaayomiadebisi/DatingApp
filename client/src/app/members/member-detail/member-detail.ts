import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  ChangeDetectorRef,
} from '@angular/core';
import { MembersService } from '../../_services/members.service';
import { Member } from '../../_models/member';
import { ActivatedRoute } from '@angular/router';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { GalleryComponent, GalleryItem, ImageItem } from 'ng-gallery';

@Component({
  selector: 'app-member-detail',
  imports: [TabsModule, GalleryComponent],
  templateUrl: './member-detail.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './member-detail.css',
  // template: `<gallery [items]="images" />`,
})
export class MemberDetail implements OnInit {
  // member!: Member;
  member!: Member;
  private cdr = inject(ChangeDetectorRef);
  images: GalleryItem[] = [];

  constructor(
    private memberService: MembersService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.loadMember();
  }

  getImages(): GalleryItem[] {
    if (!this.member?.photos) return [];

    return this.member.photos.map((photo) => new ImageItem({ src: photo.url, thumb: photo.url }));
  }
  // getImages():GalleryItem[] {
  //   const imageUrl = []
  //   for (let photo of this.member?.photos){
  //     imageUrl.push({
  //       small: photo?.url,
  //       medium: photo?.url,
  //       big: photo?.url,
  //     })
  //   }
  //   return imageUrl;
  // }

  loadMember() {
    const username = this.route.snapshot.paramMap.get('username');
    if (!username) return;

    this.memberService.getMember(username).subscribe({
      next: (member) => {
        this.member = member;
        this.images = this.getImages();
        this.cdr.markForCheck();
      },
    });
  }
}
