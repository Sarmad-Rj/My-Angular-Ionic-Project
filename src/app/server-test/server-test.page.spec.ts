import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServerTestPage } from './server-test.page';

describe('ServerTestPage', () => {
  let component: ServerTestPage;
  let fixture: ComponentFixture<ServerTestPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ServerTestPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
