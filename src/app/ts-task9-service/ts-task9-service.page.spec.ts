import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask9ServicePage } from './ts-task9-service.page';

describe('TsTask9ServicePage', () => {
  let component: TsTask9ServicePage;
  let fixture: ComponentFixture<TsTask9ServicePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask9ServicePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
