import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Try7Page } from './try7.page';

describe('Try7Page', () => {
  let component: Try7Page;
  let fixture: ComponentFixture<Try7Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Try7Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
