import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask1Page } from './ts-task1.page';

describe('TsTask1Page', () => {
  let component: TsTask1Page;
  let fixture: ComponentFixture<TsTask1Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
