import { HomePage } from './pages/home/home.page';
import { AboutPage } from './pages/about/about.page';
import { ShowroomPage } from './pages/showroom/showroom.page';
import { MagazinePage } from './pages/magazine/magazine.page';
import { MagazineIssuePage } from './pages/magazine/issue/magazine-issue.page';
import { DownloadPage } from './pages/download/download.page';
import { FaqPage } from './pages/faq/faq.page';

export interface Route {
  path: string;
  page: new () => any;
}

export const routes: Route[] = [
  { path: '/', page: HomePage },
  { path: '/index', page: HomePage },
  { path: '/home', page: HomePage },
  { path: '/about', page: AboutPage },
  { path: '/aboutus', page: AboutPage },
  { path: '/showroom', page: ShowroomPage },
  { path: '/magazine', page: MagazinePage },
  { path: '/magazine/:slug', page: MagazineIssuePage },
  { path: '/download', page: DownloadPage },
  { path: '/install', page: DownloadPage },
  { path: '/faq', page: FaqPage },
  { path: '/policy', page: FaqPage } // Alias for FAQ/Policy page
];