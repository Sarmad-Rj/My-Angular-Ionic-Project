import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Try6Page } from './try6.page';

describe('Try6Page', () => {
  let component: Try6Page;
  let fixture: ComponentFixture<Try6Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Try6Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
