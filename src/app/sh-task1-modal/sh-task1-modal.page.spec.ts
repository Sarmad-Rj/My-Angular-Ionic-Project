import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShTask1ModalPage } from './sh-task1-modal.page';

describe('ShTask1ModalPage', () => {
  let component: ShTask1ModalPage;
  let fixture: ComponentFixture<ShTask1ModalPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ShTask1ModalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
