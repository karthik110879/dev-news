import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { NewsDataResponse } from '../models/article.model';

@Injectable({
  providedIn:'root'
})


export class ApiService {
  http = inject(HttpClient)
  newsDataBaseURL = environment.NEWS_DATA_BASE_URL;
  newsDataApiKey = environment.NEWS_DATA_KEY;


  //News data api
  getNewsBasedOnKeyword(keyword:string): Observable<any> {
    return this.http.get<any>(`${this.newsDataBaseURL}${this.newsDataApiKey}&q=${keyword}&language=en`)
  }
}
