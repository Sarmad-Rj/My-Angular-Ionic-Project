import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask11ShopPage } from './ts-task11-shop.page';

describe('TsTask11ShopPage', () => {
  let component: TsTask11ShopPage;
  let fixture: ComponentFixture<TsTask11ShopPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask11ShopPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
