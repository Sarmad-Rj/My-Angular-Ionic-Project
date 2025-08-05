import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask5InputLoginPage } from './ts-task5-input-login.page';

describe('TsTask5InputLoginPage', () => {
  let component: TsTask5InputLoginPage;
  let fixture: ComponentFixture<TsTask5InputLoginPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask5InputLoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
