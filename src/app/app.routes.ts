import { Routes } from '@angular/router';
import { Explore } from './features/explore/explore';
import { Articles } from './features/articles/articles';
import { ReadArticle } from './features/read-article/read-article';

export const routes: Routes = [
  {path: "", component: Articles},
  {path: "news", component: Explore},
  {path: "home", component: Articles},
  {path: "home/:articleId/:articleTitle", component: ReadArticle},
  {path: '', redirectTo: '/home', pathMatch: 'full' }
];
