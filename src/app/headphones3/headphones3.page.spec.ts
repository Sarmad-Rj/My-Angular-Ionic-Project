import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Headphones3Page } from './headphones3.page';

describe('Headphones3Page', () => {
  let component: Headphones3Page;
  let fixture: ComponentFixture<Headphones3Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Headphones3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
