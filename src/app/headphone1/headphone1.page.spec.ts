import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Headphone1Page } from './headphone1.page';

describe('Headphone1Page', () => {
  let component: Headphone1Page;
  let fixture: ComponentFixture<Headphone1Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Headphone1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
