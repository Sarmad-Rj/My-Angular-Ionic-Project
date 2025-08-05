import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Headphone2Page } from './headphone2.page';

describe('Headphone2Page', () => {
  let component: Headphone2Page;
  let fixture: ComponentFixture<Headphone2Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Headphone2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
