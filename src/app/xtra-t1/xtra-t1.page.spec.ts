import { ComponentFixture, TestBed } from '@angular/core/testing';
import { XtraT1Page } from './xtra-t1.page';

describe('XtraT1Page', () => {
  let component: XtraT1Page;
  let fixture: ComponentFixture<XtraT1Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(XtraT1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
