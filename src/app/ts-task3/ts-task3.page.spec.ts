import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask3Page } from './ts-task3.page';

describe('TsTask3Page', () => {
  let component: TsTask3Page;
  let fixture: ComponentFixture<TsTask3Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
