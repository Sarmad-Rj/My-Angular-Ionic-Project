import { ComponentFixture, TestBed } from '@angular/core/testing';
import { XtraT2Page } from './xtra-t2.page';

describe('XtraT2Page', () => {
  let component: XtraT2Page;
  let fixture: ComponentFixture<XtraT2Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(XtraT2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
