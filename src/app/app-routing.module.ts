import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () =>
      import('./home/home.module').then((m) => m.HomePageModule),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'page1',
    loadChildren: () =>
      import('./page1/page1.module').then((m) => m.Page1PageModule),
  },
  {
    path: 'page2',
    loadChildren: () =>
      import('./page2/page2.module').then((m) => m.Page2PageModule),
  },
  {
    path: 'page3',
    loadChildren: () =>
      import('./page3/page3.module').then((m) => m.Page3PageModule),
  },
  {
    path: 'page4',
    loadChildren: () =>
      import('./page4/page4.module').then((m) => m.Page4PageModule),
  },
  {
    path: 'insta',
    loadChildren: () =>
      import('./insta/insta.module').then((m) => m.InstaPageModule),
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./login/login.module').then((m) => m.LoginPageModule),
  },
  {
    path: 'watch1',
    loadChildren: () =>
      import('./watch1/watch1.module').then((m) => m.Watch1PageModule),
  },
  {
    path: 'watch2',
    loadChildren: () =>
      import('./watch2/watch2.module').then((m) => m.Watch2PageModule),
  },
  {
    path: 'watch3',
    loadChildren: () =>
      import('./watch3/watch3.module').then((m) => m.Watch3PageModule),
  },
  {
    path: 'home1',
    loadChildren: () =>
      import('./home1/home1.module').then((m) => m.Home1PageModule),
  },
  {
    path: 'ts-task1',
    loadChildren: () =>
      import('./ts-task1/ts-task1.module').then((m) => m.TsTask1PageModule),
  },
  {
    path: 'headphone1',
    loadChildren: () =>
      import('./headphone1/headphone1.module').then(
        (m) => m.Headphone1PageModule
      ),
  },
  {
    path: 'headphones3',
    loadChildren: () =>
      import('./headphones3/headphones3.module').then(
        (m) => m.Headphones3PageModule
      ),
  },
  {
    path: 'headphone2',
    loadChildren: () =>
      import('./headphone2/headphone2.module').then(
        (m) => m.Headphone2PageModule
      ),
  },
  {
    path: 'ts-task2',
    loadChildren: () =>
      import('./ts-task2/ts-task2.module').then((m) => m.TsTask2PageModule),
  },
  {
    path: 'try',
    loadChildren: () => import('./try/try.module').then((m) => m.TryPageModule),
  },
  {
    path: 'try1',
    loadChildren: () =>
      import('./try1/try1.module').then((m) => m.Try1PageModule),
  },
  {
    path: 'try2',
    loadChildren: () =>
      import('./try2/try2.module').then((m) => m.Try2PageModule),
  },
  {
    path: 'ts-task3',
    loadChildren: () =>
      import('./ts-task3/ts-task3.module').then((m) => m.TsTask3PageModule),
  },
  {
    path: 'home2',
    loadChildren: () =>
      import('./home2/home2.module').then((m) => m.Home2PageModule),
  },
  {
    path: 'ts-task4-input',
    loadChildren: () =>
      import('./ts-task4-input/ts-task4-input.module').then(
        (m) => m.TsTask4InputPageModule
      ),
  },
  {
    path: 'ts-task5-input-login',
    loadChildren: () =>
      import('./ts-task5-input-login/ts-task5-input-login.module').then(
        (m) => m.TsTask5InputLoginPageModule
      ),
  },
  {
    path: 'xtra-t1',
    loadChildren: () =>
      import('./xtra-t1/xtra-t1.module').then((m) => m.XtraT1PageModule),
  },
  {
    path: 'xtra-t2',
    loadChildren: () =>
      import('./xtra-t2/xtra-t2.module').then((m) => m.XtraT2PageModule),
  },
  {
    path: 'try4',
    loadChildren: () =>
      import('./try4/try4.module').then((m) => m.Try4PageModule),
  },
  {
    path: 'try3',
    loadChildren: () =>
      import('./try3/try3.module').then((m) => m.Try3PageModule),
  },
  {
    path: 'try5',
    loadChildren: () =>
      import('./try5/try5.module').then((m) => m.Try5PageModule),
  },
  {
    path: 'try6',
    loadChildren: () =>
      import('./try6/try6.module').then((m) => m.Try6PageModule),
  },
  {
    path: 'ts-task6-passdata',
    loadChildren: () =>
      import('./ts-task6-passdata/ts-task6-passdata.module').then(
        (m) => m.TsTask6PassdataPageModule
      ),
  },
  {
    path: 'ts-task7-pipes',
    loadChildren: () =>
      import('./ts-task7-pipes/ts-task7-pipes.module').then(
        (m) => m.TsTask7PipesPageModule
      ),
  },
  {
    path: 'ts-task8-ng-class',
    loadChildren: () =>
      import('./ts-task8-ng-class/ts-task8-ng-class.module').then(
        (m) => m.TsTask8NgClassPageModule
      ),
  },
  {
    path: 'ts-task9-service',
    loadChildren: () =>
      import('./ts-task9-service/ts-task9-service.module').then(
        (m) => m.TsTask9ServicePageModule
      ),
  },
  {
    path: 'ts-task10-panga',
    loadChildren: () =>
      import('./ts-task10-panga/ts-task10-panga.module').then(
        (m) => m.TsTask10PangaPageModule
      ),
  },
  {
    path: 'try7',
    loadChildren: () =>
      import('./try7/try7.module').then((m) => m.Try7PageModule),
  },
  {
    path: 'ts-task11-shop',
    loadChildren: () =>
      import('./ts-task11-shop/ts-task11-shop.module').then(
        (m) => m.TsTask11ShopPageModule
      ),
  },
  {
    path: 'ts-task12-cart',
    loadChildren: () =>
      import('./ts-task12-cart/ts-task12-cart.module').then(
        (m) => m.TsTask12CartPageModule
      ),
  },
  {
    path: 'swiper',
    loadChildren: () =>
      import('./swiper/swiper.module').then((m) => m.SwiperPageModule),
  },
  {
    path: 'capacitor0-testing',
    loadChildren: () =>
      import('./capacitor0-testing/capacitor0-testing.module').then(
        (m) => m.Capacitor0TestingPageModule
      ),
  },
  {
    path: 'task1-modal',
    loadChildren: () =>
      import('./task1-modal/task1-modal.module').then(
        (m) => m.Task1ModalPageModule
      ),
  },
  {
    path: 'sh-task1-modal',
    loadChildren: () =>
      import('./sh-task1-modal/sh-task1-modal.module').then(
        (m) => m.ShTask1ModalPageModule
      ),
  },
  {
    path: 'sh-task',
    loadChildren: () =>
      import('./sh-task/sh-task.module').then((m) => m.ShTaskPageModule),
  },
  {
    path: 'server-test',
    loadChildren: () =>
      import('./server-test/server-test.module').then(
        (m) => m.ServerTestPageModule
      ),
  },
  // {
  //   path: 'rewards',
  //   loadChildren: () => import('./rewards/rewards.module').then( m => m.RewardsPageModule)
  // },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
