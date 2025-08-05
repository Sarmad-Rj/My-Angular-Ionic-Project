import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Try5Page } from './try5.page';

describe('Try5Page', () => {
  let component: Try5Page;
  let fixture: ComponentFixture<Try5Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Try5Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
