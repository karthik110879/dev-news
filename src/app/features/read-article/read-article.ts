import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Article } from '../../core/models/article.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-read-article',
  imports: [DatePipe],
  templateUrl: './read-article.html',
  styleUrl: './read-article.css'
})
export class ReadArticle implements OnInit, OnDestroy {
  actRoute = inject(ActivatedRoute);
   cdr = inject(ChangeDetectorRef);
  selectedArticle: Article | null = null;

  ngOnInit(): void {
    const rawArticle = this.actRoute.snapshot.queryParamMap.get('article') || '{}';
    try {
      this.selectedArticle = JSON.parse(rawArticle) as Article;
    } catch {
      this.selectedArticle = null;
    }
    this.cdr.detectChanges();
  }


  redirectUser(article:Article) {
    if(article.link) {
      window.open(article.link, "_blank");
    } else {
      console.warn('No link available for this article.');
    }
  }

  ngOnDestroy(): void {
    this.selectedArticle = null;
  }


}
