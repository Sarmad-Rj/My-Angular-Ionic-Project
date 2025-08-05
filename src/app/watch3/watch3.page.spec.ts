import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Watch3Page } from './watch3.page';

describe('Watch3Page', () => {
  let component: Watch3Page;
  let fixture: ComponentFixture<Watch3Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Watch3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
