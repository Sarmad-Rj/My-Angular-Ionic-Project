import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Try4Page } from './try4.page';

describe('Try4Page', () => {
  let component: Try4Page;
  let fixture: ComponentFixture<Try4Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Try4Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
