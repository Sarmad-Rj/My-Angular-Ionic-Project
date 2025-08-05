import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Try3Page } from './try3.page';

describe('Try3Page', () => {
  let component: Try3Page;
  let fixture: ComponentFixture<Try3Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Try3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
