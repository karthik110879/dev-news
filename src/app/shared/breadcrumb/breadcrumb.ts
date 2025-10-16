import { NgClass } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterLink, NgClass],
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.css',
  standalone: true
})
export class Breadcrumb implements OnInit {
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  breadcrumbs = [
    {
      id:52,
      title: 'Home',
      path: 'home/'
    }
  ]

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(event => {
        console.log('EVENTS ==>>', event);
        const currentPath = this.router.url;

        // update breadcrumb
       this.breadcrumbs = this.generateBreadcrumb(currentPath)
       console.log('this.breadcrumb', this.breadcrumbs);

      })

    this.cdr.detectChanges()
  }

  generateBreadcrumb(path:any) {
    const segments = path.split('/').filter(Boolean);
    console.log('segments',segments);
    return segments.map((seg:any, i:number) => (
      {
      id: Math.floor(Math.random() * 90) + 10,
      title: decodeURIComponent(seg),
      path: '/' + segments.slice(0, i + 1).join('/'),
    }
  ))
  }

}
