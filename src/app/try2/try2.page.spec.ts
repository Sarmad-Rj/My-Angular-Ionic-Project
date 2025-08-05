import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Try2Page } from './try2.page';

describe('Try2Page', () => {
  let component: Try2Page;
  let fixture: ComponentFixture<Try2Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Try2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
