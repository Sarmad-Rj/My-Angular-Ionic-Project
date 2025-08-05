import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask12CartPage } from './ts-task12-cart.page';

describe('TsTask12CartPage', () => {
  let component: TsTask12CartPage;
  let fixture: ComponentFixture<TsTask12CartPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask12CartPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
