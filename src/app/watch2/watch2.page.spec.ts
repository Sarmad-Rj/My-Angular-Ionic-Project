import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Watch2Page } from './watch2.page';

describe('Watch2Page', () => {
  let component: Watch2Page;
  let fixture: ComponentFixture<Watch2Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Watch2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
