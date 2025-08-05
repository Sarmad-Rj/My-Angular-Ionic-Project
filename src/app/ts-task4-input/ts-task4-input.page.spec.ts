import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask4InputPage } from './ts-task4-input.page';

describe('TsTask4InputPage', () => {
  let component: TsTask4InputPage;
  let fixture: ComponentFixture<TsTask4InputPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask4InputPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
