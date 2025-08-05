import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask8NgClassPage } from './ts-task8-ng-class.page';

describe('TsTask8NgClassPage', () => {
  let component: TsTask8NgClassPage;
  let fixture: ComponentFixture<TsTask8NgClassPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask8NgClassPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
