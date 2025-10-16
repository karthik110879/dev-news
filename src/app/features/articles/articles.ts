import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Breadcrumb } from "../../shared/breadcrumb/breadcrumb";
import { Loader } from "../../shared/loader/loader";
import { Article } from '../../core/models/article.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-articles',
  imports: [Loader],
  templateUrl: './articles.html',
  styleUrl: './articles.css'
})
export class Articles implements OnInit {
  newsService = inject(ApiService);
  cdr = inject(ChangeDetectorRef);
  router = inject(Router)

  articles:any[]=[];
  isPageLoading:boolean = false;


  ngOnInit(): void {
    this.getNewsBasedOnKeyWord("jobs")

  }


  getNewsBasedOnKeyWord(keyword:string) {
    this.isPageLoading = true;
    this.newsService.getNewsBasedOnKeyword(keyword).subscribe({
      next: (data) => {
        console.log('News DAta ==> ', data.results);
        this.articles = data.results || [];
        this.isPageLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('Error while fetching news data', err);
        this.isPageLoading = false;
        this.cdr.detectChanges();
      },
    })
  }

  openNewArticle(selectedArticle:Article) {
    console.log('Article ===>', selectedArticle);
    this.router.navigate(['home', `${selectedArticle.article_id}`, `${selectedArticle.source_priority}`], {queryParams: {article: JSON.stringify(selectedArticle)}})
  }

}
