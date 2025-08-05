import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Try1Page } from './try1.page';

describe('Try1Page', () => {
  let component: Try1Page;
  let fixture: ComponentFixture<Try1Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Try1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
