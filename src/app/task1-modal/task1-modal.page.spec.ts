import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Task1ModalPage } from './task1-modal.page';

describe('Task1ModalPage', () => {
  let component: Task1ModalPage;
  let fixture: ComponentFixture<Task1ModalPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Task1ModalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
