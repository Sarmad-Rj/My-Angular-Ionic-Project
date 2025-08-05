import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Capacitor0TestingPage } from './capacitor0-testing.page';

describe('Capacitor0TestingPage', () => {
  let component: Capacitor0TestingPage;
  let fixture: ComponentFixture<Capacitor0TestingPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Capacitor0TestingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
