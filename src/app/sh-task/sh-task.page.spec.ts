import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShTaskPage } from './sh-task.page';

describe('ShTaskPage', () => {
  let component: ShTaskPage;
  let fixture: ComponentFixture<ShTaskPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ShTaskPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
