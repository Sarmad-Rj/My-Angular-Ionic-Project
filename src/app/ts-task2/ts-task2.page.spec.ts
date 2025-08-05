import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask2Page } from './ts-task2.page';

describe('TsTask2Page', () => {
  let component: TsTask2Page;
  let fixture: ComponentFixture<TsTask2Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
