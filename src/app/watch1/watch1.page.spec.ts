import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Watch1Page } from './watch1.page';

describe('Watch1Page', () => {
  let component: Watch1Page;
  let fixture: ComponentFixture<Watch1Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Watch1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
